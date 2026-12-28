---
name: interactive-director
description: Turn a topic, article, or concept into a self-contained interactive HTML explainer using vanilla HTML, CSS, and JavaScript.
---

# Interactive Director

Turn a topic, article, or concept into a browser-native interactive explainer.

## Intent

The output is a useful, visual explanation people can operate. It is not a slide deck, a dashboard shell, or a static illustration.

## Workflow

1. **Frame the model.** Identify the one relationship the user should understand, the inputs that can change it, and the observable output.
2. **Plan the interaction.** Choose one primary manipulation (slider, drag, step, toggle, or click). Keep state small and visible.
3. **Build one self-contained HTML file.** Use semantic HTML, inline CSS, and inline JavaScript. No APIs, fonts, CDN assets, trackers, or runtime dependencies.
4. **Explain in layers.** Give a plain-language premise, a live visual, a compact readout, and a short takeaway that updates with state.
5. **Make it resilient.** Support touch and keyboard controls, readable contrast, reduced motion, narrow screens, and a reset path.
6. **Verify.** Open the file locally, exercise the main control and reset, and run the repository smoke test.

## Output contract

- Write to `demos/<kebab-case-name>.html`.
- Include a `<main>`, a single `<h1>`, a visible `aria-live` readout, and a reset button.
- Use labels for controls and `@media (max-width: 720px)` for mobile layout.
- Keep the core model deterministic and explain its assumptions in the page.
- Prefer Canvas or SVG only when it makes the changing relationship clearer; otherwise use HTML/CSS.

## Quality bar

The first screen must answer: “What am I looking at?”, “What can I change?”, and “What changed?” within a few seconds. A demo is done when its interaction is understandable without narration and remains usable at 320px wide.

## Prompt template

> Create a self-contained Interactive Director demo about **[topic]**. The learner should understand **[relationship]** by manipulating **[control]** and observing **[output]**. Use vanilla HTML/CSS/JS, no external assets, include a reset, keyboard/touch support, responsive layout, and a short live takeaway. Save it as `demos/[name].html` and test it locally.

## Reference note

The staged workflow and skill-oriented repository shape were informed by [doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director). No source code or assets are copied here.
