# Initial design

## Shape

`AGENTS.md` defines repository behavior, `skills/interactive-director/SKILL.md` defines the generation contract, `demos/` contains portable examples, and `tests/` contains cheap local checks.

## Principles

1. One idea per demo.
2. One obvious manipulation.
3. A visible model, not a black box.
4. No network or paid service in the generated artifact.
5. Mobile is a first-class canvas, not a later breakpoint.

## Reference investigation

The reference repository exposes a dedicated skill directory, a README-led quickstart, examples/assets, docs, and MIT licensing. Its Code Engine emphasizes local code generation, approval-friendly previews, and precise timeline/layout control. Interactive Director adapts the useful parts—skill contract, staged thinking, local output—while removing video-specific tooling and all paid generation dependencies.
