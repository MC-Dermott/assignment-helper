# Physics Assignment Helper

Practice site for students' N5 and Higher Physics assignments. Static site, same approach as the Explain Question Trainer.
Edit the content, then run `python3 build.py` and publish `index.html`.

- N5 content: `src/content.js` (experiments, marks map, practice steps), `src/banks.js` (evaluation, physics and "find the factor" examples).
- Higher content: `src/content_h1.js` (virtual experiments, 20-mark scheme, course-report insights), `src/content_h2.js` (practice sections), `src/banks_h.js` (examples).
- Tools: `src/tools.js` (virtual lab, table builder with uncertainties, graph tool), `src/levels.js` and `src/levels_h.js` (levelled steps, uncertainty and analysis questions), `src/diagrams.js` (set-up diagrams), `src/app.js` (pages, course switching, full assignment).

Tabs: Start here, Marks map (rate yourself on each mark), Practise a section (scaffolded steps), Full virtual assignment (run a virtual experiment, write up each stage, self-mark out of 20), My progress (download/load progress file; covers both courses).

Rules for examples (the teacher offers these to students, so keep them out of the practice examples): N5 evaluation/physics avoid V-I, I-R, P-V, V-T and specific heat capacity of a metal; Higher avoids refractive index, critical angle, g, acceleration down a slope, inverse square law, equations of motion, internal resistance, capacitor charge and voltage, Vpeak and Vrms.
The virtual lab never tells students how many readings to take.

Structure inspired by Kwantum's assignment helpers; all content and code written for this site.
Live at https://mc-dermott.github.io/assignment-helper/ (GitHub Pages, main branch).
