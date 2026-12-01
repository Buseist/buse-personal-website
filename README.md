# Buse — Personal Portfolio

A responsive, soft-blue personal portfolio presenting my interests, photography and three selected interactive course projects.

## Interaction promise
Visitors can choose what they want to discover about my creative work. The site responds to each choice with a short contextual message and takes them to the selected section. Regular navigation keeps all content available without using the Explore interaction.

## Interaction premises
- **Agency:** visitors choose a route through the Explore controls, filter project cards and browse the photo gallery.
- **Reciprocity:** the site acknowledges Explore choices with a contextual message and navigation. The response is deliberately simple and pre-written; it does not claim to learn from visitors.

## Library and comparison
- **Used:** GSAP 3.12.5, loaded from cdnjs, for the staggered hero text entrance and image fade.
- **Other interactions:** written in plain JavaScript (Explore responses, project filtering, Read More, gallery previous/next, keyboard controls and return-to-home).
- **Compared alternative:** Anime.js. Both libraries can animate DOM elements; GSAP's sequencing controls fit the small staggered entrance already implemented. Anime.js would not add a necessary capability for this limited effect.
- **Interaction Atlas:** animation-focused area. The assignment guide confirms GSAP is included in the Atlas and is suitable for time-based animation. The exact cluster label should be copied from the Atlas map before submission; it could not be independently verified from the exported website files.

## Featured projects
- **Hidden Reservoir:** https://buseist.github.io/hidden-reservoir/
- **Ghost Sentinel:** https://buseist.github.io/ghost-sentinel/
- **Give & Grow:** https://buseist.github.io/give-and-grow/

Only these three projects are included in this portfolio version, as selected by me. If another course project or Assignment 1 is required for the final course inventory, add its card and working URL before submission.

## Gallery and contact
- Gallery photos open in an in-page lightbox.
- Previous / Next buttons and keyboard arrow keys browse the photos.
- Escape closes the lightbox; Home returns to the homepage.
- Public contact: buseistanbulluoglu@hotmail.com
- GitHub: https://github.com/buseist

## Process
Captioned hero and projects wireframes plus an interaction-flow sketch are in `process/`. These are reconstructed documentation of the implemented design, not original dated Figma exports.

## Credits
- Personal photographs: provided and selected by Buse.
- Project preview images: screenshots from Buse's Hidden Reservoir, Ghost Sentinel and Give & Grow projects.
- Fonts: DM Sans and Playfair Display, loaded from Google Fonts.
- GSAP 3.12.5: https://gsap.com/ and https://cdnjs.com/libraries/gsap
- Academic readings are listed in `PROJECT-NOTE.md`.

## AI use
ChatGPT was used to assist with code review, interaction implementation, documentation drafts and proofreading. I reviewed the output and made decisions about the content and visual direction. For example, I removed an extra project card suggested during drafting because it was not part of the portfolio I wanted to submit, and I kept only the three selected projects. I am responsible for understanding and editing the submitted code.

## Live demonstration preparation
The hero motion values are named constants near the top of `script.js`: `HERO_TEXT_DURATION`, `HERO_TEXT_STAGGER`, `HERO_IMAGE_DURATION` and related values. For a simple live change, increase `HERO_TEXT_DURATION` from `0.7` to `1.4`, save, reload and explain that the hero text now enters more slowly. The animation respects `prefers-reduced-motion`.

## Publish
Upload the contents of this folder to the root of the `buseist.github.io` repository. Keep `assets/`, `process/`, `index.html`, `style.css` and `script.js` in their current relative locations. After publishing, test the home page and all three project links in a private browser window and on a phone.
