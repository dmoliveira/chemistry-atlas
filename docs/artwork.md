# Illustration plates and media production

The cover and chapter plates were generated with GPT Image for this course. Their purpose is to help readers recognise chapters. Treat the orbital curves, glassware, crystals and other motifs as illustration. The interactive models and worked examples define the quantities being taught.

## Cover brief

> A single stylised atom, landscape 3:2 on warm ivory paper. Mid-century scientific textbook engraving in fine navy linework. Several thin elliptical paths wrap a dimensional nucleus of individually etched vivid vermilion and French blue spheres. Small orbiting particles, delicate stipple shading, a few dotted construction lines and tiny registration crosses. Isolated and centred with clear margins. No lettering, numbers or labels.

The course plate is [atom.webp](../public/art/atom.webp). The GitHub [banner](../public/art/banner.png) uses the same plate with live typesetting rendered in the browser. The orbital logo is an original [SVG](../public/mark.svg).

## Chapter plate prompts

The following reusable prompt briefs summarise the five generation requests. The first plate sheet used a 3:2 landscape format with four equal quadrants and clear white gutters. Each object was isolated on pure white, drawn with fine cross-hatching and stippled ink in the style of a vintage chemistry text. Labels, letters, numbers and dividing lines were excluded.

The remaining sheets used the first sheet as the visual reference with this shared direction.

> Use the attached illustration sheet as style and composition reference. Make a NEW set of FOUR scientific engravings, same exact 3:2 landscape white page with 2 by 2 equal quadrants and white gutters, each object centered with margin in its own quadrant. Exquisite vintage screen printed chemistry textbook, bright ink and crisp stippling. No text, no labels, no writing or letters or numbers. No lines between quadrants. Background pure white.

| Sheet | Upper left in blue | Upper right in vermilion | Lower left in green | Lower right in violet |
| --- | --- | --- | --- | --- |
| Foundations | [Glassware](../public/art/1.webp) | [Atomic orbitals](../public/art/2.webp) | [Ball-and-stick molecule](../public/art/3.webp) | [Test tubes](../public/art/4.webp) |
| Core | [Piston](../public/art/5.webp) | [Thermometer](../public/art/6.webp) | [Hourglass](../public/art/7.webp) | [Pipette](../public/art/8.webp) |
| Applied | [Galvanic cell](../public/art/9.webp) | [Polymer chain](../public/art/10.webp) | [Microprocessor](../public/art/11.webp) | [Prism](../public/art/12.webp) |
| Advanced | [Standing wave](../public/art/13.webp) | [Terminal](../public/art/14.webp) | [Membrane](../public/art/15.webp) | [Data plot](../public/art/16.webp) |

Each sheet was split into four 768 × 512 crops and encoded with cwebp at quality 87. The cover uses quality 90. The background is blended with the page colour in CSS.

## Reproducible diagrams

The [lab thumbnails](../public/previews/) are browser captures of the real diagrams and renderers. Use [the capture script](../scripts/previews.mjs) with a local preview URL. The [film renderer](../scripts/films.mjs) draws each frame from equations, elapsed time and the authored sequence of concepts. None of the lab motions rely on moving a static illustration.

The diagrams in [workshops](../src/workshops/Diagram.tsx) and [maths help](../src/maths/Sketch.tsx) are SVG drawings calculated from the current controls. They keep the model labels and the numerical reading together. The [water workshop](images/water-workshop.jpg) and [numerical derivative](images/derivative.jpg) are captures from a clean local browser profile. After building, run `node scripts/study-previews.mjs` with Playwright Chromium installed to regenerate both documentation images. The script uses a temporary loopback preview and leaves the public site untouched.
