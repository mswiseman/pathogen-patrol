# Game languages

English, Spanish (broadly understandable Latin American vocabulary), and French.
Choose **L: Language** on the title or pause screen. Arrow keys and Enter or direct taps select a language. The choice uses `pp_lang`; notebook IDs, campaign progress, difficulty, and learning mode are unchanged.

`translations.json` maps an English display string to `[Spanish, French]`. Latin scientific names, character names, and the Pathogen Patrol brand remain unchanged. Text is localized before wrapping. Compound messages explicitly translate their parts. Do not translate internal level IDs or saved notebook keys.

After editing the catalogue, run `python3 localization/build.py`. The complete catalogue stays embedded in `index.html`, so downloading that one file still works without a server. Run `node localization/test.cjs` to check coverage, glyphs, text fit, saved progress, and language switching. The phone test is a browser snippet in `phone-test.js` for an isolated test copy with analytics removed.

The Spanish and French text is AI translated. A source-backed second review on December 7, 2026 checked the catalogue against plant-pathology and terminology references and corrected 14 translations across 11 entries. See [the review and references](REVIEW_2026-12-07.md). This was a second pass by the same AI assistant, not an independent human translator or fluent plant pathologist's sign-off. Translations preserve the existing English lesson scope; source-language scientific caveats are listed separately in the review.
