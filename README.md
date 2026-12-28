# Priyadarshi Edutech — RRB JE Civil Engineering

**रुक जाना नहीं | An initiative by [Dipanshu Priyadarshi](https://www.dipanshupriyadarshi.co.in)**

[Open RRB JE Civil Engineering](https://dipanshupriyadarshi.github.io/rrb-je-ce/) · [BPSC preparation portal](https://edutech.dipanshupriyadarshi.co.in/) · [Main repository](https://github.com/dipanshupriyadarshi/priyadarshi-edutech)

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
