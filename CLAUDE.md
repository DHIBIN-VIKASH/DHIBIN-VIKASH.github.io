# Repo workflow

This is a personal GitHub Pages portfolio site (solo-owned, no collaborators/PR review process). Default workflow for Claude Code sessions in this repo:

- Commit and push directly to `main`. Do not create feature branches or pull requests for routine updates (publications, content edits, styling) unless the user explicitly asks for a PR or a branch.
- If a session was started on an auto-generated feature branch, merge it into `main` and push `main` directly rather than leaving work stranded on the branch.

# Name

- Always display the owner's name as **Dhibin Vikash K P**, everywhere on the site, including author lists. Never show the indexed form "Kolarpatti Ponnusamy DV" (or variants like "Ponnusamy DVK"), even when copying an author list from PubMed or a journal.

# Metrics and profiles

- Citation metrics come from ResearchGate only (Research Interest, citations, h-index). They appear in the band under the stats on both index.html and research.html; update both by hand from the user's ResearchGate profile.
- Do not show Google Scholar anywhere on the site: no Scholar metrics, links or icons.

# Adding publications (research.html)

- Cards are grouped by month, newest month first, so the timeline's month labels never step backwards. Within a month the order is the user's choice (new papers go to the top of their month by default). Renumber every `pub-index` to match.
- The vertical timeline beside the cards is built by script from the cards themselves: one point per card, in its journal colour, labelled with month and year only (e.g. "Nov 26"), never the day. The label comes from each card's `data-date="YYYY-MM"` (month of publication, or acceptance if not yet published); a card without it gets a point but no label.
- Each card has `data-themes` (space-separated keys: `spine evidence methods ai knee global`); the theme tags and Theme filter counts are built from it. Add a key to the `THEMES` map in the page script before using a new one.
- Each card shows a `<div class="pub-authors">` line (before `.pub-divider`) with the owner's name as `<strong>Dhibin Vikash K P</strong>` (see Name above). Take author lists from PubMed or the published paper; never guess them. Unpublished papers get no author line.
- The "Featured Papers" spotlight shows the papers the user chose: currently Morbid Obesity (JBJS OA) and the Agentic AI framework (JBJS OA). Keep them until the user says otherwise; never add or swap papers there on your own, including new publications. Its "Key takeaways" come only from the article's own text (abstract or full text); if no article text is available yet, show the pending note instead of takeaways. The same Featured Papers cards also appear on index.html (`#spotlight`); keep both pages identical.
- Letters to the editor, commentaries and other correspondence go in the "Letters & Commentaries" section (`#letters`, `.lt-card`), newest first, not in the publication list. They get no timeline point and are excluded from all peer-reviewed counts and the home page's latest five. Same name, author-list and DOI-coming-soon rules as papers. The home page's "Latest correspondence" strip shows the newest letter card; update it, the `.lt-count` number there, the `.s-count` badge on the research.html Letters heading, and the "Letters & Commentaries" stat (amber counter) in the research.html stats strip whenever a letter is added.
- Preprints use `data-journal="rsq"`. Their timeline point is a hollow ring, and they are excluded from all peer-reviewed counts.
- The "Peer-Reviewed Journals" stat counts distinct non-preprint journals; bump it by hand when a paper lands in a new journal.
- The home hero has a proof line (`.proof`) with the publication and journal counts; update it whenever either count changes.
