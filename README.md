# 🌈 Word Pals

A cheerful first-words flash card app for kindergarten and early readers.

## What little learners can do
- Meet four friendly animal pals and explore 48 picture-supported first words.
- Turn over big flash cards, hear words read aloud, and practise at their own pace.
- Play a simple pick-the-word game or try typing with a grown-up.
- Earn stars, revisit tricky words, and save progress on the same device.
- Grown-ups can add custom words and make a backup of the learner's word lists.

No login, tracking, external images, or build tools needed. The app works offline after it has loaded once.

## Publish on GitHub Pages
1. Upload `index.html`, `style.css`, `app.js`, and `words.js` to the repository root.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
3. Open `https://<your-username>.github.io/flashcardapp/` after Pages finishes deploying.

## Add or change the picture words
Edit `words.js`. Each word is `[word, kind, child-friendly clue, example sentence, picture emoji]`. Deck characters are set in `DECK_CHARACTERS`.
