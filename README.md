# Interactive Director

Interactive Director is a free, open Agent Skill for turning a topic into a browser-native interactive explainer. It favors a small model, one clear manipulation, and a visible result.

## Try the examples

Open the [demo gallery](index.html), or launch any file directly:

- [Orbit Lab](demos/orbit-lab.html) — change velocity and watch an orbit become a collision, ellipse, or escape path.
- [Subscription Growth](demos/subscription-growth.html) — tune acquisition, conversion, churn, and price to see recurring revenue compound.
- [Sorting Algorithms](demos/sorting-algorithms.html) — step through bubble, selection, and insertion sort with live comparisons.
- [Queue Lab](demos/queue-lab.html) — change arrival and service rates to reveal backlog growth.

All demos are static files. Open them directly in a browser; no server, API key, build step, or network request is required.

Every demo is one self-contained HTML file. It works offline after download and uses no API, CDN, analytics, framework, or paid service.

## Install the skill

Example: [Solo Business Simulator](demos/solo-business-simulator.html) lets you adjust monthly leads, conversion rate, and offer price to explore a ¥1,000,000 monthly revenue target.

Copy `skills/interactive-director/` into the skills directory used by your coding agent, or point the agent at this repository. Then ask:

```text
Read skills/interactive-director/SKILL.md. Create an interactive explainer about [topic].
The learner should understand [relationship] by changing [control] and observing [output].
Save the result in demos/[name].html and run the local tests.
```

## GitHub Pages

The repository is GitHub Pages-ready: `index.html` is the root entry point and all links are relative. No build step is required. Publish the repository root as the Pages source when ready.

## Custom explainers

Need a tailored interactive explanation for a product, workshop, article, or internal training? [Open a GitHub Issue](https://github.com/rireme33/Director-Lab/issues/new) for a paid custom production inquiry. Include the audience, topic, desired interaction, deadline, and delivery format.

## Skill

Read [skills/interactive-director/SKILL.md](skills/interactive-director/SKILL.md) before asking an agent to create a new explainer. The fourth-demo generation prompt and result are recorded in [docs/prompts.md](docs/prompts.md).

## Development

```bash
npm test
```

The test suite checks that each demo is present, self-contained, and includes the interaction/accessibility hooks required by the skill. GitHub publication is intentionally out of scope for this initial release.

## License

MIT. The design is independently implemented. The workflow was informed by the public structure of [stickman-video-director](https://github.com/doorlessai/stickman-video-director), also MIT licensed.
