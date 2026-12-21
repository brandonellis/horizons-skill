# Horizons artifact design

The demo extends the established readiness register in assets/progress-shell.css
and references/visual-identity.md. It does not replace the product's visual world.
Barlow Condensed headings, Barlow body, JetBrains Mono only for dates/revisions.
Pale green reading surface, forest ink, blue source links, amber proposed changes;
dark mode retains the existing counterpart tokens. Fonts load explicitly, and every
stylesheet reads them from three tokens (`--rm-font-display`, `--rm-font-body`,
`--rm-font-mono`), so a project's brand swaps them in one place.

Roadmap lanes are the primary working surface. Changes and upcoming decisions
lead into the board; evidence and grade opportunities use progressive disclosure.
Native controls, visible keyboard focus, responsive stacked horizons, printable
source details and honest draft/persistence labels are required.

Diagrams (skill flow, C4 architecture) carry meaning by shape and line style on the
neutral tokens, never by a new hue: throughline colour and grade colour keep their
single meanings. Timestamps print in words (`14 Sep 2026, 12:00 UTC`) with the exact
value in `datetime`. In a dark scheme a filled table header uses the quiet surface and
a strong rule, not an ink slab.
