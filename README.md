# Priyadarshi Edutech — RRB JE Civil Engineering

**रुक जाना नहीं | An initiative by [Dipanshu Priyadarshi](https://www.dipanshupriyadarshi.co.in)**

[Open RRB JE Civil Engineering](https://dipanshupriyadarshi.github.io/rrb-je-ce/) · [BPSC preparation portal](https://edutech.dipanshupriyadarshi.co.in/) · [Main repository](https://github.com/dipanshupriyadarshi/priyadarshi-edutech)

## Flashcards

Open **Flashcards** on the dashboard or in the reader. Pick a collection, subject and chapter or topic. Search across both sides, shuffle, star a card, or filter for new, due and reviewed cards. Reveal before rating. Space reveals a card and the arrow keys navigate when the card area has focus.

**Again** schedules tomorrow. **Known** advances through 1, 3, 7, 15 and 30 days. Ratings stay in this browser, independent of test scores and chapter completion. Switching devices does not transfer them.


| Collection | Cards |
| --- | ---: |
| Study notes, with PDF page prompts for pages without usable text | 9,671 |
| All PYQs | 800 |
| Book exercises across 115 chapters | 4,260 |
| Extra drills | 608 |

PYQ fronts use the existing revision prompts. Open the original paper for full wording. The 100 cancelled-shift records are reference-only. Note cards are generated from extracted PDF text. Open the source for figures, multi-column tables and formulas that may have lost formatting. Page images and external papers may require internet access.

## V4.0 study tools

Open **Study workspace** from the PDF side controls. On narrow screens use **Tools** first. The workspace edits the existing page reminder and follows the active PDF page. It stacks above the document on small screens.

- **Revision book** gathers page reminders, saved pages, annotated-page links, text annotations, Study Lab notes and practice bookmarks. Open the original page to see ink. Use the reader’s Annotated PDF download to export drawings.
- **Mistake notebook** adds confidence labels to practice and tests. Mark confidence before answering in practice. Submit the session to record confidence, repeated errors and revision dates. Incorrect, guessed and doubtful answers start a 1, 3, 7, 15 and 30 day review sequence. Correct answers on due reviews advance the schedule. Earlier sessions have no new confidence data.
- **PYQ trends** groups 700 keyed records into 24 subject groups across seven non-cancelled shifts. Practice uses existing revision questions, separate from the original-paper view.

Find these three tools on the dashboard. Search and filter the revision book, then use **Print / Save PDF** for a text copy. Calculator results and rough-sheet drawings are temporary. Personal notes stay in browser storage on this device. Use the existing backup tools before clearing site data. Question shares are calculated from the filtered records and do not predict the next exam.

The workspace module loads on demand. PDF rendering limits canvas resolution according to screen size.

## V3.0 readiness

**My Exam Readiness** displays chapter progress, graded non-cancelled PYQ accuracy and recent session results. Exchange a dated JSON summary with the BPSC readiness view using the export and import buttons. Imports leave question history untouched. This is a manual comparison, without automatic cloud synchronization.

## Integrated preparation portal

- Matching Priyadarshi Edutech navigation, dashboard, preparation centre and Exam Mission Arena.
- Two-way exam selector between BPSC and RRB JE; both original URLs and repositories remain intact.
- 700 indexed PYQs across seven non-cancelled papers (800 across all eight papers when the cancelled shift is included), with the original answer keys.
- 11 study subjects, 115 chapters, 12 source PDFs including the course guide, and 4,260 book-exercise entries.
- 608 separate extra-drill entries, preserved from the existing question bank.
- Notes search, saved pages, PDF reading/annotations/downloads, practice and timed test modes, option elimination, performance and Smart Study Lab, revision scheduling and subject missions.
- New dashboard uses the existing reader and question stores, with chapter completion, unique graded questions, latest completed-session accuracy and revision-due counts.
- Responsive desktop, tablet and mobile layout; dark theme and adjustable blue light filter.

## Technical notes

This project is a static site. Serve over HTTP(S), e.g. GitHub Pages or `python -m http.server`; opening the HTML directly is not supported for PDF fetching. PDF files load on demand. The original assets, question banks, vendor code and storage keys `PE_rail_notes_1`, `peCivilReaderV2` and existing annotation keys are retained. The new interface layer lives in `assets/edutech.js`, `assets/edutech.css` and `assets/portal-switch.js`. Scores and progress stay in the original RRB browser origin; the BPSC portal has separate storage. Shared login/cloud sync is not implemented.

This is an independent educational site. Source PDFs, original questions and answer keys retain their respective source attribution and ownership. Not an official RRB website.

Copyright © Dipanshu Priyadarshi 2026 — platform branding and original content.

## Continuous PDF reader

Open Notes and choose a book. Scroll in Pan mode to read across page boundaries. Type a page number and press Enter or Go, use the page list, or select a chapter. On smaller screens and in Focus mode, tap the page counter on the right to open the side controls.

The reader keeps nearby pages rendered. Bookmarks, reminders, drawing tools and chapter actions follow the active page. Switch back to Pan after drawing to scroll by touch. Page numbers count PDF sheets, including covers.
