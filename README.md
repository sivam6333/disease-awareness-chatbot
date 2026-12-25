# Health Atlas · Disease awareness chatbot

Open index.html in a browser with the other files alongside it. No installation, tracking, database or API key is needed.

Ask about dengue, malaria, diabetes, tuberculosis or hypertension. Try “TB”, “मधुमेह” or “dengue and malaria”. Select a suggested topic to open the corresponding [WHO fact sheet](https://www.who.int/news-room/fact-sheets). The linked pages are in English.

## How retrieval works

A small bilingual dictionary maps disease names and aliases to WHO links. Exact names score 1. For longer words the tool compares sets of character trigrams using the Sørensen–Dice coefficient. Scores below 0.6 are rejected. Approximate results are labeled. Short aliases require an exact match.

Run `node test.js` to check aliases, spelling variations, multiple topics and unknown inputs.

This is an educational information retrieval prototype. It does not infer disease from symptoms, provide clinical advice or use a generative model. Language support is limited to the included vocabulary. No voice feature is implemented.
