# Health Atlas

[Try the hosted demo](https://sivamdangua.pages.dev/health-atlas/)

I wanted a short way to look up a WHO fact sheet even when I only remembered part of the spelling. Try typing diabete, T.B. or मधुमेह. You can also select a topic directly.

I included dengue, diabetes, tuberculosis, hypertension and malaria. The search works in English and Hindi. The linked [WHO fact sheets](https://www.who.int/news-room/fact-sheets) are in English.

## How it works

I keep a small list of names and aliases in search.js. Exact matches come first. For longer English words I compare overlapping groups of three characters using the Dice coefficient. I mark close spellings as possible matches. I only allow a single edit after the first two letters for a possible match. I require exact blood pressure terms, Hindi aliases and short names like TB. For example, the search used to confuse hypotension with hypertension. I added a regression test for that pair.

This is a local text search with a chat interface. There is no trained model, medical assessment or generated advice. A symptom such as fever on its own gives no disease suggestion.

## Run it

Open index.html in a browser. Use node test.js to check the search rules. The page embeds the same search engine. Searches stay in this tab and source links open WHO pages in English.
