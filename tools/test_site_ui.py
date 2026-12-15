"""Run against the served repository, e.g. python tools/test_site_ui.py URL --axe PATH."""
import argparse
import json
import shutil
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("url", help="Repository root URL ending in /")
parser.add_argument("--axe", type=Path, help="Optional axe-core 4.x bundle")
parser.add_argument("--screenshots", type=Path, help="Evidence directory")
args = parser.parse_args()
site = json.loads((ROOT / "data/site-catalog-v0.1.json").read_text())
amps = json.loads((ROOT / "data/amp-library-v0.1.json").read_text())
errors = []


def visit(route, title):
    page.goto(urljoin(args.url, "#/" + route))
    expect(page.get_by_role("heading", level=1)).to_have_text(title)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(reduced_motion="reduce")
    page.on("pageerror", lambda error: errors.append(str(error)))
    for width in [320, 390, 768, 1440]:
        page.set_viewport_size({"width": width, "height": 900})
        for route, title in [
            ("", "Biblioteca de timbres"), ("bandas", "Bandas"),
            ("banda/nirvana", "Nirvana"), ("timbres", "Timbres"),
            ("multiuso", "Multiuso"), ("timbre/ff-ov2", "FF OV2"),
            ("manual", "Equipamentos e manual"),
            ("amplificadores", "Amplificadores"),
            ("amplificadores/marshall-jcm800", "Marshall JCM800"),
            ("amplificadores/hiwatt-jupiter", "Hiwatt Jupiter 320")
        ]:
            visit(route, title)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (route, width)
            if args.axe and width in (320, 1440):
                page.add_script_tag(path=str(args.axe))
                result = page.evaluate("""async () => (await axe.run(document, {runOnly:
                    ['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v => v.id)""")
                assert not result, (route, width, result)
            if args.screenshots and not route and width in (390, 1440):
                args.screenshots.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(args.screenshots / f"catalog-{width}.png"), full_page=True)

    visit("amplificadores", "Amplificadores")
    expect(page.locator(".amp-card")).to_have_count(20)
    expect(page.locator(".amp-drawing")).to_have_count(20)
    expect(page.get_by_role("status")).to_have_text("20 de 20 referências · 30 modelos MOSAIC")
    page.get_by_label("Instrumento", exact=True).select_option(label="Contrabaixo")
    expect(page.locator(".amp-card")).to_have_count(5)
    page.get_by_role("button", name="Limpar").click()
    page.get_by_label("Marca", exact=True).select_option(label="Marshall")
    expect(page.locator(".amp-card")).to_have_count(3)
    page.get_by_role("button", name="Limpar").click()
    page.get_by_role("searchbox").fill("Marty Friedman")
    expect(page.locator(".amp-card")).to_have_count(1)
    page.get_by_role("button", name="Limpar").click()
    page.get_by_role("searchbox").fill("Mar8002")
    expect(page.locator(".amp-card")).to_have_count(1)
    page.get_by_role("link", name="Ver ficha e fontes").click()
    expect(page.get_by_role("heading", level=1)).to_have_text("Marshall JCM800")
    expect(page.locator(".amp-mosaic-slot")).to_have_count(2)
    page.get_by_role("link", name="Ver presets com Mar8002").click()
    expect(page.get_by_role("heading", level=1)).to_have_text("Timbres")
    expect(page.get_by_role("searchbox")).to_have_value("Mar8002")
    for family in amps["families"]:
        visit("amplificadores/" + family["id"], family["brand"] + " " + family["reference"])
        assert page.locator(".amp-mosaic-slot strong").all_text_contents() == family["slots"]
        assert page.locator(".amp-evidence article").count() == len(family["artists"])
        if family["artists"]:
            assert page.locator(".amp-evidence article a").count() == len(family["artists"])
    visit("amplificadores/hiwatt-jupiter", "Hiwatt Jupiter 320")
    expect(page.locator("main")).to_contain_text("Nenhuma associação comprovada")
    visit("timbre/ff-ov2", "FF OV2")
    page.get_by_role("link", name="Consultar amplificador de referência").click()
    expect(page.get_by_role("heading", level=1)).to_have_text("Vox AC30")
    for artist in site["artists"]:
        visit("banda/" + artist["id"], artist["name"])
        assert page.locator(".card").count() == len(artist["reference_tracks"])
        for track, anchor in zip(artist["reference_tracks"], page.locator(".card").all()):
            assert anchor.get_attribute("href") == "#/timbre/" + track["preset_id"]
    for preset in site["presets"]:
        visit("timbre/" + preset["id"], preset["name"])
        panels = page.locator(".module h3").all_inner_texts()
        assert len(panels) == len(preset["modules"])
        for title, module in zip(panels, preset["modules"]):
            assert module["module"] + " · " + (module["model"] or "Modelo não confirmado") in title
            assert title.endswith("ON" if module["enabled"] else "OFF")
        assert page.locator(".control strong").all_text_contents() == [
            k["name"] for m in preset["modules"] for k in m["knobs"]]
        recipe = page.locator("a[download]").get_attribute("href")
        response = page.request.get(urljoin(args.url, recipe))
        assert response.ok and response.json() == json.loads((ROOT / recipe).read_text())
    visit("timbre/ff-ov2", "FF OV2")
    expect(page.locator("main")).to_contain_text("VXAC30")
    visit("timbre/met-rth", "MET RTH")
    expect(page.locator("main")).to_contain_text("MesR2")
    visit("timbre/nir-ds", "NIR DS")
    expect(page.locator("main")).to_contain_text("DS2", ignore_case=True)
    visit("multiuso", "Multiuso")
    expect(page.locator(".card")).to_have_count(8)
    visit("", "Biblioteca de timbres")
    page.reload()
    page.keyboard.press("Tab")
    expect(page.locator(".skip")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.locator("main")).to_be_focused()
    page.get_by_role("searchbox").fill("RHCP")
    page.keyboard.press("Enter")
    expect(page.get_by_role("heading", level=1)).to_have_text("Timbres")
    assert page.locator(".card").count() > 0
    page.get_by_role("searchbox").fill("")
    expect(page.locator(".card")).to_have_count(40)
    page.get_by_label("Banda", exact=True).select_option(label="Metallica")
    page.get_by_label("Timbre", exact=True).select_option(label="Clean")
    expect(page.locator(".card")).to_contain_text(["MET CL"])
    page.get_by_role("searchbox").fill("xyzxyz")
    expect(page.get_by_role("status")).to_have_text("0 de 40 timbres")
    page.route("**/data/catalog.json", lambda route: route.abort())
    page.reload()
    expect(page.get_by_role("heading", level=1)).to_have_text("Falha ao carregar o catálogo")
    assert not errors, errors
    browser.close()
print("PASS — 4 larguras, 20 referências / 30 amps, 19 bandas, 40 fichas e receitas, filtros, teclado e falha de carga.")
