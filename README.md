# 🌈 Word Pals

## 繁體中文

Word Pals 現已提供繁體中文介面，並以中英雙語呈現預設學習內容：
- **英文單字花園**：保留英文目標詞、解釋及例句，並附上繁體中文詞語、解釋和例句。
- **中四生物**：保留英文生物詞彙和定義，並提供繁體中文術語及解釋。
- **中四數學**：保留英文 HKDSE 類型題目、答案及解題步驟，並附繁體中文翻譯；數學式維持原樣。

應用程式介面、提示、遊戲操作和家長設定均以繁體中文顯示。自訂字卡可分別輸入英文及中文內容；學習進度仍只儲存在本機裝置。

A flash card app with a first-words garden for early readers and a separate Hong Kong Form 4 Biology revision area.

## What little learners can do
- Meet four friendly animal pals and explore 48 picture-supported first words.
- Turn over big flash cards, hear each word read aloud, and practise at their own pace.
- Play a simple pick-the-word game or try typing with a grown-up.
- Earn stars, revisit tricky words, and save progress on the same device.
- Grown-ups can add custom words and make a backup of the learner's word lists.

No login, external images, or build tools needed. Analytics is off by default.

## Form 4 HKDSE Biology
Choose **Form 4 Biology**, select a chapter, then choose **Study** for spaced-repetition flash cards or **Quiz** for multiple choice or typed answers. Biology progress is tracked separately from Word Garden card progress.

The set has 377 English vocabulary cards across 13 chapters, with original definitions. The [EDB Biology Curriculum and Assessment Guide](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/science-edu/Bio_C_and_A_Guide_updated_e_20151126.pdf) covers Forms 4–6; the chapter selection also draws on [St. Francis Xavier's College's Form 4 teaching plan](https://www.sfxc.edu.hk/docs/courseoutline/BIO_F4.pdf). Schools may teach topics in different years or sequences. This is a Form 4 revision resource, not the full HKDSE syllabus.

## Form 4 HKDSE Mathematics
Choose **Form 4 Maths** to start with **Chapter 2: Quadratic Equations (II)**. Six plain-language lessons have worked examples, from solving basics to the discriminant, unknown coefficients, root relationships, new equations and mixed applications. Chapter numbering varies by textbook.

The 120 original HKDSE-style cards are not official past-paper questions. Choose one knowledge area or a shuffled mix of all six, flip to see the answer, then expand **Show step-by-step explanation**. The chapter follows the quadratic equations objectives in the [EDB Mathematics Compulsory Part](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_CP_e_202611.pdf).

Questions use native MathML for exam-style notation, with no external renderer. In `maths-questions.js`, use `$...$` for inline maths and `[[...]]` for a centred equation. Use braces to group a whole numerator, denominator or radicand without showing brackets, e.g. `{2 ± √6}/2`.

The **Official HKDSE Maths past papers** section links to HKEAA publication listings for Mathematics (Compulsory Part) from 2016 through 2025, and to the Hong Kong Public Libraries collection for selected papers. Its Paper 1 topic map lists Section B quadratic graphs/transformation question numbers based on [Dsetopia's independent topic index](https://dsetopia.com/maths-cp/paper-1/past-papers). These are related to, but not a complete mapping of, this chapter's discriminant and roots/coefficient topics. The app does not reproduce or host official exam papers.

## Publish on GitHub Pages
1. Upload `index.html`, `style.css`, `app.js`, `words.js`, `biology.js`, `biology-zh.js`, `maths-questions.js`, `maths-notation.js`, `maths.js`, and `analytics.js` to the repository root.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
3. Open `https://<your-username>.github.io/flashcardapp/` after Pages finishes deploying.

## Add or change the picture words
Edit `words.js`. Each built-in word is `[English word, part of speech, English meaning, English example, picture, Chinese word, Chinese meaning, Chinese example, Chinese part of speech]`. Deck characters are set in `DECK_CHARACTERS`.

Biology chapters are in `biology.js`, with a `[term, definition]` pair for each card. `biology-zh.js` provides Traditional Chinese term and definition translations keyed by the exact English term.

## Optional Google Analytics 4
Leave `data-measurement-id` blank in `index.html` to keep Google Analytics disabled. A numeric property or stream ID is not a web Measurement ID. Find the `G-...` ID under **Admin → Data streams → your Web stream** in Google Analytics.

Before adding the ID, review the privacy requirements for a child-directed site and provide any required notices and verifiable parental consent. The in-app opt-in is a browser preference; it does not verify a parent's identity. In the GA4 property, turn off Enhanced Measurement for the stream and leave Google signals and ads personalization disabled.

Once configured, **我的字卡 → 家長隱私設定 → 允許 Google Analytics** lets a grown-up opt in for that browser. The app requests the Google tag only after opt-in and sends one page view per page load without query parameters or fragments. It does not send custom words, quiz answers, or learning progress. Turning analytics off stops future collection from this app in that browser; it does not erase previously collected data.

To check collection, opt in on the published site and look for `page_view` in **Reports → Realtime** in the property that owns the configured web stream. A loaded tag does not confirm that Google received the event. If the event is missing, verify the stream's Measurement ID and check browser content blockers and Google Analytics data filters. Use [Google Tag Assistant](https://tagassistant.google.com/) to inspect tag activity.
