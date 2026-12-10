# Cracking the Bubble

A React + Vite starter extracted from the AI Health bubble prototype. The demo shows the dress, wedding, and weight-goal bubbles from Emily’s story. Use it as the starting point for the next design iteration in Codex.

## Run locally

Unzip the archive and open the `bubble-interaction` folder as a new project in Codex. Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For a production build, run `npm run build`. Use `npm run preview` to serve the build locally.

## Compare the interaction

Open `reference/cracking-the-bubble.html` directly in a browser to see the original, self-contained prototype. `reference/compact.png` and `reference/expanded.png` show the React build in both states.

| State | Behavior to preserve |
| --- | --- |
| Entrance | Three bubbles drift into position with a small overshoot. Replay to inspect the timing. |
| Compact | Each bubble shows a label. Photos and color give the bubbles distinct identities. |
| Drag | Pull a bubble toward another to see a curved glow connect them. Release to fade the connection and spring back without opening the detail. |
| Expand | Tap a bubble, or focus it and press Enter. The reveal starts at that bubble and grows to the edges of the phone screen. The source, title, and one short explanation follow. |
| Collapse | Back and Escape return focus to the same bubble. If the entrance is still running, the animation reverses from its current position. |
| Appearances | Compare Photo + particles, Glass, Particle ring, and Gradient orbit in either state. |
| Reduced motion | Content opens immediately, particles stop shimmering, and the replay button reflects the system preference. |

The review controls sit outside the phone. The date button comes from the original demo and updates the wedding bubble after confirmation. The photos and story text are sample assets from that prototype.

## Where to make changes

| File | Edit here |
| --- | --- |
| `src/BubbleExperience.jsx` | Phone preview, active bubble, expanded content, focus, replay, and the date demo |
| `src/BubbleCluster.jsx` | Compact bubble rendering, pointer capture, drag position, and release |
| `src/motion.js` | Durations, drag threshold, connection distance, reveal geometry, and canvas glow |
| `src/bubbleData.js` | Labels, source copy, photos, bubble size and position, palette, and particle count |
| `src/Sparkles.jsx` | Particle placement and per-particle timing |
| `src/styles.css` | Glass, edges, shadows, text, gradients, and layout |
| `src/assets/` | The two photos and three Samsung One font weights |

## Starter prompt for Codex

> Read this README, then run the React prototype. Use `reference/cracking-the-bubble.html` as the visual and motion baseline. Work on the bubble interaction only. Keep the compact cluster, drag connection and spring-back, and edge-to-edge reveal with a short explanation. Make my next changes in `src/`, keeping content in `bubbleData.js` and reusable timing values in `motion.js`. After each change, show me what changed and check tap, drag, Back, Escape, and reduced motion on desktop and mobile.
