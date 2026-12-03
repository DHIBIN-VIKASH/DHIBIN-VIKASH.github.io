# Repo workflow

This is a personal GitHub Pages portfolio site (solo-owned, no collaborators/PR review process). Default workflow for Claude Code sessions in this repo:

- Commit and push directly to `main`. Do not create feature branches or pull requests for routine updates (publications, content edits, styling) unless the user explicitly asks for a PR or a branch.
- If a session was started on an auto-generated feature branch, merge it into `main` and push `main` directly rather than leaving work stranded on the branch.

# Adding publications (research.html)

- Every `<article class="pub-card ...">` needs `data-date="YYYY-MM-DD"` (publication date, or acceptance date if not yet published), or `data-date="YYYY-MM"` when only the month is known. The date shown beside each card's point on the vertical timeline comes from this; a card without one gets a point but no date.
- Cards are ordered strictly newest first by `data-date`, with `pub-index` numbered to match. A card with only a month (`YYYY-MM`) always goes below every card with a full date in that same month.
- Preprints use `data-journal="rsq"`. Their timeline point is a hollow ring, and they are excluded from all peer-reviewed counts.
- The "Peer-Reviewed Journals" stat counts distinct non-preprint journals; bump it by hand when a paper lands in a new journal.
