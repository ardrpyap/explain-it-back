#!/usr/bin/env python3
"""UI test: 390px viewport, full explain-back flow + screenshots."""
import pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).parent
URL = (ROOT / "index.html").as_uri()
shots = ROOT / "screenshots"; shots.mkdir(exist_ok=True)
errors = []

with sync_playwright() as p:
    b = p.chromium.launch()
    page = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.goto(URL)
    page.wait_for_timeout(400)
    assert "refuses to answer" in page.inner_text("body")
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print("home overflow px:", overflow)
    page.screenshot(path=str(shots / "01-home-390.png"))

    # start photosynthesis
    page.click(".concept >> nth=0")
    page.wait_for_timeout(400)
    assert "Sinta, adikmu" in page.inner_text("#chat")
    print("chain start:", page.inner_text("#chainCount"))

    # half explanation -> some links lit, adik asks follow-up
    page.click("#demoHalf"); page.click("#sendBtn"); page.wait_for_timeout(900)
    print("after half:", page.inner_text("#chainCount"))
    assert "3 dari 5" in page.inner_text("#chainCount").lower()
    page.screenshot(path=str(shots / "02-session-half-390.png"))

    # full explanation -> complete + transfer question
    page.click("#demoFull"); page.click("#sendBtn"); page.wait_for_timeout(900)
    print("after full:", page.inner_text("#chainCount"))
    assert "5 dari 5" in page.inner_text("#chainCount").lower()
    assert "tes pindah" in page.inner_text("#chat")
    page.screenshot(path=str(shots / "03-chain-complete-390.png"))

    # transfer answer -> summary
    page.fill("#input", "Karena nggak kena matahari, daunnya nggak bisa masak makanan, jadi kekurangan energi dan lemes.")
    page.click("#sendBtn"); page.wait_for_timeout(1400)
    body = page.inner_text("body")
    assert "Rantainya nyambung semua" in body, "summary missing"
    assert "penjelasan pertamamu" in body.lower() and "penjelasan lengkapmu" in body.lower()
    overflow2 = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print("done overflow px:", overflow2)
    page.screenshot(path=str(shots / "04-summary-390.png"))

    # keyword stuffing gate on warung concept
    page.click("#againBtn"); page.wait_for_timeout(300)
    page.click(".concept >> nth=2"); page.wait_for_timeout(300)
    page.fill("#input", "cabai stok sedikit pembeli rebutan harga naik panen raya harga turun")
    page.click("#sendBtn"); page.wait_for_timeout(900)
    chat = page.inner_text("#chat")
    print("stuffing chain:", page.inner_text("#chainCount"))
    assert "daftar hafalan" in chat, "anti-stuffing gate did not fire"
    page.screenshot(path=str(shots / "05-anti-stuffing-390.png"))

    # chip tap inserts word
    page.click(".chip >> nth=0")
    assert "gagal panen" in page.input_value("#input")
    b.close()

print("JS errors:", errors if errors else "none")
assert not errors
print("ALL UI TESTS PASS")
