# Blog diagrams

Each post folder holds two files exported from a draw.io diagram in the project's own repository. The `.drawio.svg` in that repository, at the commit the post links, is the source of truth. Never edit these exports by hand.

- `architecture.svg`: the image inside the post. Vector, it follows light and dark mode, and draw.io's `--optimize-svg` drops the embedded PNGs that make the source 1 to 2 MB.
- `cover.png`: the post's `cover_image`, used for link previews (1200x630, light theme). Social sites don't accept SVG.

Regenerate from the portfolio root with Git Bash and the draw.io desktop app (set `DRAWIO` if it isn't in the default install path):

```bash
scripts/export-diagram.sh ../ml-platform d9407705a221dfc89e3c00a1c4ca86368e45a5a1 docs/ml-platform-beyond-the-notebook.drawio.svg beyond-the-notebook
scripts/export-diagram.sh ../ml-platform d9407705a221dfc89e3c00a1c4ca86368e45a5a1 docs/ml-platform-api-boundary.drawio.svg the-api-boundary-and-stateful-orchestration
scripts/export-diagram.sh ../ml-platform 7e94337f07e88aef666e1132de29f1c886dba8c7 docs/architecture-aws.drawio.svg the-feedback-ladder
scripts/export-diagram.sh ../finops-agent 127c52b docs/finops-agent-architecture.drawio.svg from-cloud-patterns-to-production
```

Exported with draw.io 32.8.0.
