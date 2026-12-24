# Listening Strategies · Acoustic Lab

An interactive, authentic **Computer-Delivered IELTS (CD-IELTS)** listening training studio built around *Listening Strategies for the IELTS Test* — featuring all **7 Units (121 exercises + 4 full 40-question Mock Tests)**, **120 matched HD MP3 tracks**, crisp redrawn vector maps/charts/timetables, live text highlighter, forensic mistake diagnostics, and a persistent **Keyword & Paraphrase Notebook (Mashq Daftari)**.

## Key Features
- **Signature Acoustic Studio Audio Deck**: Live Web Audio API frequency equalizer, animated headphone playback indicator, 0.75×–1.25× speed, ±5s skip, **A–B Micro-Listening Loop** for dictation/shadowing, plus Local MP3 upload & British English TTS fallback for unbundled mock tests.
- **Authentic CD-IELTS Exam Mode**: Single-play audio lock, live countdown timer, official `A- / A / A+` font scaling, official contrast themes (`Standard`, `Black-on-Yellow`, `Yellow-on-Black`), Flag-for-Review, and bottom numbered question palette.
- **Smart Highlighter & 1-Click Keyword Capture**: Select any text in questions or tapescripts to highlight in 3 colors, attach notes, or send straight into your Keyword Table.
- **Post-Listening Mistake Analyzer & Keyword Notebook**: Smart IELTS answer grading (UK/US spelling, number/date/currency/time equivalence), automatic error categorization (`TR`, `PR`, `SP`, `NM`, `LC`, `UN`), Flashcard Self-Test mode, CSV export, Printable Study Sheet, and JSON progress backup/restore.
- **Curated IELTS Listening Mastery Playbook**: Evidence-based techniques on distractors, connected speech, signposting, micro-listening, and high-frequency paraphrases.
- **Responsive Design**: Tailored for both laptops and mobile phones.
- **SaaS-Ready Clean Architecture**: Modular ES2022 codebase with swappable `StorageRepository` (`src/services/storage.js`) and `EntitlementService` (`src/services/entitlements.js`) ready for future authentication & subscriptions.

## Quick Start (Local)
Double-click `Start_Listening_Studio.bat` on Windows, or run:
```bash
python -m http.server 8765
```
Then open `http://127.0.0.1:8765`.

## Deploying to GitHub Pages
Push this `app/` directory to a GitHub repository and enable **Settings → Pages → Deploy from branch** (zero build step required!).
