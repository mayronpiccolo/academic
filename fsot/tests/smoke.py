import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright, expect
root = Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(root.parent)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/{root.name}/"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_BIN", "/usr/bin/chromium"), args=["--no-sandbox"])
    page = browser.new_page(accept_downloads=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("dialog", lambda d: d.accept())
    page.goto(url)
    expect(page.get_by_role("heading", name="Your FSOT study desk")).to_be_visible()
    assert page.evaluate("qs.length") >= 48
    assert page.evaluate("TOPICS.every(t=>qs.filter(q=>q.topic===t).length>=8)")
    assert page.evaluate("qs.every(q=>q.options.length===4 && q.why.length===4 && new Set(q.options).size===4 && Number.isInteger(q.correct) && q.correct>=0 && q.correct<4)")
    assert page.evaluate("new Set(qs.map(q=>q.prompt)).size===qs.length")
    page.get_by_role("button", name="Take the diagnostic").click()
    for i in range(18):
        expect(page.get_by_text(f"Question {i+1} of 18", exact=False)).to_be_visible()
        if i == 5:
            page.reload()
            expect(page.get_by_text("Question 6 of 18", exact=False)).to_be_visible()
        correct = page.evaluate("qs[current.ids[current.answers.length]].correct")
        page.get_by_role("radio").nth(correct).check()
        page.get_by_role("button", name="Save answer").click()
    expect(page.get_by_role("heading", name="18 / 18 correct")).to_be_visible()
    page.get_by_role("link", name="See progress", exact=True).click()
    expect(page.get_by_text("1 of 3 study days this week.", exact=False)).to_be_visible()
    assert page.evaluate("state.baseline.length") == 18
    page.get_by_role("link", name="Practice", exact=True).click()
    page.get_by_role("button", name="Start 12 coached questions").click()
    page.get_by_role("button", name="Not sure").click()
    expect(page.get_by_text("Unanswered. Answer:", exact=False)).to_be_visible()
    page.get_by_role("link", name="Save and exit").click()
    page.get_by_role("button", name="Resume session").click()
    expect(page.get_by_text("Unanswered. Answer:", exact=False)).to_be_visible()
    page.get_by_role("button", name="Next question").click()
    expect(page.get_by_text("Question 2 of 12", exact=False)).to_be_visible()
    page.get_by_role("link", name="Practice", exact=True).click()
    page.get_by_role("button", name="Start timed set").click()
    assert page.locator("#timer").inner_text() != "Untimed"
    page.evaluate("current.deadline = Date.now()-100")
    expect(page.get_by_text("Time’s up.", exact=False)).to_be_visible()
    page.get_by_role("link", name="See progress", exact=True).click()
    with page.expect_download() as d:
        page.get_by_role("button", name="Export progress").click()
    page.locator("#import").set_input_files(str(d.value.path()))
    expect(page.get_by_text("Progress imported.")).to_be_visible()
    assert page.evaluate("state.baseline.length") == 18
    assert page.evaluate("""(()=>{const s=state.days;state.days=['2027-01-04','2027-01-07','2027-01-10','2027-01-11','2027-01-13','2027-01-17'];const values=[streak(new Date(2027,0,15)),streak(new Date(2027,0,17)),streak(new Date(2027,0,20)),streak(new Date(2027,0,27))];state.days=s;return values;})()""")==[1,2,2,0]
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(url)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.get_by_role("link", name="Study", exact=True).click()
    page.locator("#area").select_option("1")
    expect(page.locator("#lesson-topic").locator("option")).to_have_count(10)
    page.get_by_role("button", name="3. Open topic lesson").click()
    expect(page.get_by_role("link", name="Watch at", exact=False).first).to_be_visible()
    expect(page.get_by_text("In progress", exact=True)).to_be_visible()
    page.get_by_role("button", name="Mark lesson studied").click()
    page.reload()
    expect(page.get_by_text("Studied", exact=True)).to_be_visible()
    expect(page.get_by_role("button", name="Mark as in progress")).to_be_visible()
    page.get_by_role("link", name="Exam mode", exact=True).click()
    page.get_by_role("button", name="Start timed", exact=True).click()
    expect(page.get_by_text("Question 1 of 50", exact=False)).to_be_visible()
    page.evaluate("current.deadline=Date.now()-100")
    expect(page.get_by_role("heading", name="Section submitted")).to_be_visible()
    page.get_by_role("button", name="Start next section").click()
    expect(page.get_by_text("Question 1 of 45", exact=False)).to_be_visible()
    page.get_by_role("link", name="Study plan", exact=True).click()
    expect(page.get_by_role("heading", name="Road to the February FSOT")).to_be_visible()
    page.get_by_text("Take the untimed baseline", exact=True).click()
    expect(page.locator("#task-0")).to_be_checked()
    page.reload()
    expect(page.locator("#task-0")).to_be_checked()
    page.get_by_role("link", name="Topic map", exact=True).click()
    page.locator("#catalog-area").select_option("0")
    page.locator("#catalog-query").fill("exchange rates")
    page.get_by_role("link", name="Trade, comparative advantage, barriers, and exchange rates").click()
    expect(page.get_by_role("heading", name="Trade, comparative advantage, barriers, and exchange rates")).to_be_visible()
    page.get_by_role("button", name="Mark topic reviewed").click()
    page.reload()
    expect(page.get_by_role("button", name="Unmark reviewed")).to_be_visible()
    page.get_by_role("link", name="Open topic lesson", exact=True).click()
    page.get_by_role("button", name="Mark as in progress").click()
    page.get_by_role("button", name="Mark lesson studied").click()
    page.get_by_role("link", name="Study passport", exact=False).first.click() if page.get_by_role("link", name="Study passport", exact=False).count() else page.goto(url + "#passport")
    expect(page.get_by_role("heading", name="Diplomatic Passport")).to_be_visible()
    assert not errors, errors
    browser.close()
server.shutdown()
print("Passed: mobile layout, subpath assets, baseline, resume/reload, feedback, timer, export/import, streak.")
