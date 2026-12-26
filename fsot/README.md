# Field Notes | FSOT Study

An independent, static Foreign Service Officer Test study desk. No login, install, analytics, API keys, or server needed. The questions are original practice, not official test items or a score predictor.

## Try locally

From this folder:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Opening index.html directly can display the app, but local-file storage behavior differs by browser. Use localhost or Pages for reliable progress.

## Publish on GitHub Pages

1. Create or choose a GitHub repository. Put these extracted files at the repository root, with index.html beside the JavaScript and CSS files. Include the empty .nojekyll file.
2. Commit and push the files to main.
3. On GitHub, open **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
4. Once the deployment finishes, open the site URL shown in Settings → Pages.

For an existing repo, you can instead place these files together in its docs/ folder and choose **/docs** as the publishing source. All app assets use relative paths. See [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

A standard GitHub Pages site may be public. The site bundle contains no personal profile, answers or history. Do not commit exported progress backups; those contain study history. Progress is only in the current browser profile and origin unless you export and import it. Clearing site data removes it; changing URLs normally gives you a fresh local record.

## The two practice modes

- **Practice → Coached practice:** Pick a 12- or 24-question mixed set, a topic drill, or the matching set after a lesson. Get the correct answer and a short explanation for every choice immediately after submitting each response.
- **Exam mode:** Choose a full 125-question rehearsal or one of the three complete sections, each with timed and untimed options. Move between questions within the section, flag items, and change responses before submitting. No explanations or score are shown until that exam session ends. The next section starts explicitly after a break.
- **Study plan:** Check off the dated plan from December 26, 2026. Enter the confirmed appointment to anchor the final review, taper, and logistics; optionally add an intensive study stretch. The published February testing window is January 30–February 6, 2027. Check Pearson before booking. The app does not make appointments or send reminders.

## Share a quiz question

Open **Challenge** in the menu, or choose **Share this as a quiz** after seeing feedback on a coached question. **Share question** uses the device share sheet where supported, otherwise copies the question and options or displays them ready to copy. On a published HTTPS site, it includes a link to the same question; in a local preview it shares text only. The payload does not include the answer, who answered, or any study progress. Challenge attempts do not count as study sessions and never alter scores or XP. Question positions are stable link IDs; do not reorder the bank after publishing.

## Study Passport

Open the Study Passport from Dashboard, Study, or Progress. Each new XP level unlocks one country stamp. The fictional Diplomatic Passport has 30 collectible stops sorted by approximate great-circle distance from Washington, D.C., to each country’s capital (Pretoria for South Africa). It starts with Canada and Mexico. Every third stamp is a mystery destination revealed at its XP threshold. New stamps animate onto the page as you earn them, with a static equivalent when reduced motion is enabled. Every unlocked stamp has a sourced country fact. Existing XP applies immediately; the route was reordered, but no XP or study progress is reset. It is a fictional study reward, not a travel or government document. Earn 20 XP and a stamp the first time you finish a distinct topic lesson, 10 XP the first time you complete a related practice set with at least five answers, and 25 XP for one full rehearsal per week with at least 100 answers. Lessons count toward the three-day weekly goal. Badges recognize milestones such as studying across all three areas. XP does not measure mastery, and retries, clicks, and restoring a completion mark do not generate duplicate rewards. Existing lesson and related practice history from old versions is credited once; points and badges are private to the browser and included in progress exports.

## Topic path and tracking

In **Study**, choose **Area → Topic → Open topic lesson**. The dropdown lists all 60 topic-map entries grouped under the official areas. Opening a topic changes it from **Not started** to **In progress**; finishing takes one explicit click on **Mark lesson studied**. Every topic has a dedicated text lesson, a worked example, a linked public explainer video, and a quick check. You can move a topic back to In progress without losing related practice history. Study, Topic map, and Progress use the same status. Progress shows recent topics, study dates where available, and a link back to each topic. Earlier manual review marks are retained.

## Topic map

Open **Topic map** to browse 60 high-yield study topics under the three current public FSOT areas. Filter by area, search, or let the app pick a random topic from the filtered list. Each entry opens an objective, a study resource, a dedicated lesson and video, and a broader practice set. Mark individually reviewed topics to keep your place. The official guide supplies the exam areas, not an exhaustive item-level syllabus; the 60-topic breakdown is a study outline, not an official list of questions.

## Study workflow

- Start on **Study** each study day. Choose an exam area and topic, pick a random topic in that area, randomize both, or choose **Needs more study**. The recommendations use the latest weekly test when available, otherwise recent practice. Read the lesson, open an existing video from its publisher, then try the quick check and related practice. The videos open on public publisher pages in a new tab and require internet. No subscription is needed for the study readings or videos. OpenStax reading links go straight to the free web text; government references use USAGov or original public sources. No video files are bundled. Existing broader lessons and external reference links are still available.
- Use the first two study days for short lesson-and-practice blocks. On the third, start with a lesson and set aside a longer block for the **Weekly test**. You can take it on another day instead.
- The full original simulation has 125 questions: 50 Job Knowledge, 45 English Usage & Comprehension, and 30 Logical Reasoning. Start untimed or choose 35/35/45-minute section timers. The next section’s timer waits for you to continue. No answers are revealed until the end. The report gives overall and area percentages, scores for each topic, specific skills to revisit, and links back to relevant lessons. Later tests reuse items from the bank (155 items), so rising scores aren’t independent predictions of exam success. The official State Department practice test is linked for comparison.

- Take the untimed diagnostic (18 questions). It samples four Job Knowledge topics, English usage and comprehension, and logical reasoning. Results appear at the end.
- Start a 12-question mixed set or drill a topic. Feedback explains each option. The mixed set prefers unseen questions and revisits skills missed at least two days earlier when a fresh variant exists.
- Check recent distinct-question accuracy by topic, the first diagnostic baseline, and your weekly streak. A finished set with at least five submitted responses counts as one day; the weekly goal is any three days, Monday through Sunday.
- Use the optional timed sets once ready. The timer runs if you leave mid-set. These short sets are not official full-test simulations.
- For a longer study block, use the [State Department's official practice test](https://careers.state.gov/fso-practice-test-main-instructions/). The app's scope follows that guide's October 2025 revision; interview and later assessment stages are outside this app.

## Maintenance

Question format: [topic, skill, prompt, options, correctIndex, explanations], with four options, four explanations, and a zero-based correct index. Add variants using the same topic and skill label. Keep the existing question order when editing: progress uses question positions as IDs. The original 72 keep their positions in version 2 so existing browser progress and backups still work. The new item groups are loaded after the original bank. If expanding later, append to the last group or migrate to stable question IDs before inserting items earlier.

Optional end-to-end test: with Chromium and Python Playwright installed, run `python3 tests/smoke.py` from this directory. Set CHROMIUM_BIN to the location of your Chromium executable if needed.

Run the dependency-free logic checks with `node tests/logic.cjs`.
