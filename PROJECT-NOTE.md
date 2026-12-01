# Project Note — A Little Creative World

## Promise
My website offers a way to discover my creative work. The Explore area lets visitors choose what they want to see: projects, interests, photographs or more about me. The site acknowledges each choice with a short message and takes the visitor to the relevant section. Regular navigation remains available, so interaction is optional rather than a barrier.

## Premises and theory
The design combines Agency and Reciprocity. Agency appears in the Explore choices, project filters and gallery controls: visitors decide where to go and what to view. Shneiderman (1983) describes direct manipulation as acting on visible objects through clear, incremental actions. This informed my use of labelled choices and visible filters instead of hidden commands. A limitation is that choosing a section is simple control, not deep customisation.

Reciprocity appears when a selection receives a contextual response and navigation. Rafaeli and Sudweeks (1997) explain that stronger interactivity involves later messages taking account of earlier exchanges. This encouraged me to make the interface respond rather than remain static. However, the response is pre-written and does not learn from visitors or remember earlier choices; it is a limited, reactive form of reciprocity. Agency gives visitors control, while Reciprocity makes that control visible through the site’s reply.

## Libraries and decisions
I use GSAP 3.12.5 for the hero entrance sequence: staggered text and a gentle image fade. Filtering, navigation and gallery controls use plain JavaScript so their behaviour stays easy to inspect and change. The course guide lists GSAP in the Atlas; I compared it with Anime.js. GSAP’s sequencing control suits this effect; Anime.js could also animate DOM elements, but adds no needed capability for this small sequence.

## What testing taught me
A friend who had not seen the site found navigation simple, all clickable elements functional and the interface comfortable. They also liked the visual design. This confirmed that the navigation and visual direction were understandable; no major redesign followed this single test.

## References
- Shneiderman, B. (1983). “Direct Manipulation: A Step Beyond Programming Languages.” *Computer*, 16(8), 57–69. https://www.cs.umd.edu/~ben/papers/Shneiderman1983Direct.pdf
- Rafaeli, S., & Sudweeks, F. (1997). “Networked Interactivity.” *Journal of Computer-Mediated Communication*, 2(4). https://doi.org/10.1111/j.1083-6101.1997.tb00201.x
