# 📚 FlashCard App

A free vocabulary flash card web app for secondary school students.

## Features
- 5 built-in vocabulary decks (academic words, adjectives, verbs, science, feelings)
- Flip cards with spaced repetition (Leitner system) – hard words come back sooner
- 🔊 Pronunciation (text-to-speech)
- 📝 Quizzes: multiple choice or type the word
- ✏️ Create your own decks, bulk import, export/import backups
- ⭐ XP points, 🔥 daily streak, progress bars, dark mode
- Works on phones, tablets and computers; no login – progress is saved in the browser

## Publish on GitHub Pages
1. Create a new public repository named **`flashcardapp`**.
2. Upload `index.html`, `style.css`, `app.js` and `words.js` to the repository root.
3. Go to **Settings → Pages**, set *Source* to **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute, open `https://<your-username>.github.io/flashcardapp/`.

## Adding more built-in words
Edit `words.js` – each entry is `["word", "part of speech", "meaning", "example sentence"]`.
