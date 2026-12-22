---
title: "Games for Life 2026 Industry Report"
year: 2026
dates: "Oct 2026 – Dec 2026"
blurb: "Design of a 28-page industry report on how older adults play, including a reusable Figma template, charts, and a color system tested for color accessibility."
tags: ["information-design"]
tracks: ["design"]
category: "data-research"
published: true
draft: false
stack:
  - Figma
  - Python
cover:
  # The report is under embargo until its release, so both pictures are
  # wireframes: backgrounds kept, text drawn as bars, photos and charts as gray
  # blocks. The card is a close crop of seven spreads, large enough for the
  # colors to read at card size; the head shows all 28 pages as reader spreads.
  wide: "/media/games-for-life-report/cover-card.webp"
  heroWide: "/media/games-for-life-report/pages-overview.webp"
  heroWhole: true
  tone: "light"
  alt: "The 28 pages of the report as wireframes, arranged as facing pages in four rows: navy, white, light blue, yellow, and red backgrounds, with text drawn as gray bars and photos and charts as gray blocks."
  caption: "The 28-page report shown as wireframes while the finished report remains under embargo."
quickFacts:
  - label: "Role"
    value: "Report design and data visualization"
  - label: "Outcome"
    value: "28-page report and reusable Figma template; release expected at GDC 2027"
credits:
  skills:
    - Editorial design
    - Data visualization
    - Color systems
    - Accessibility review
  tools:
    - Figma
    - Python
  team:
    - group: Report design and data visualization
      people:
        - Zhuoqi Liu
    - group: Supervising
      people:
        - Bob De Schutter
    - group: Advising
      people:
        - Leanne Chukoskie
        - Celia Pearce
        - Casper Harteveld
        - Miso Kim
  note: "The research, data, findings, photos, and final text belong to the Games for Life team. I designed the report and its charts and checked every chart against the team’s data. AI tools, including Claude Code, helped with parts of the text drafting, chart production, data checks, and Figma reorganization."
  collapse: false
---

## A template for the second edition

Games for Life’s 2026 Industry Report examines how adults aged 50 and older play, with game developers as its primary audience. I designed the 28-page report and built a reusable Figma template for future editions, establishing a consistent visual system for layouts, typography, and charts to support clear reading and data comparison. Alongside the report, I also redesigned the team’s website, bringing its games and research into a more accessible online experience. See the [website case study](/work/games-for-life/) for the broader project.

The research and data came from the Games for Life team. Bob De Schutter supervised the project and had final editorial approval. **The report remains under embargo until its release; the pages shown here use placeholder text and figures.**

<figure>
  <img
    src="/media/games-for-life-report/grid-spread.webp"
    alt="Two facing report pages as wireframes, with twelve pink columns on each page. Headings and text bars, three text columns, gray chart blocks, and highlighted note boxes all start and end on column edges."
    width="1872"
    height="1252"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Pages 10 and 11 as wireframes, showing the 12-column grid: 32 pt columns, 12 pt gutters, and 48 pt margins.</figcaption>
</figure>

<details>
<summary>Template specifications</summary>

The 2025 edition had no reusable design source file, so I built a new template in Figma. It covers 28 US Letter pages on a 12-column grid, with a page count divisible by four for saddle-stitch booklet printing. Shared text styles and color variables keep the layouts consistent and make the file reusable for future editions.

The type scale uses 12 pt body text and 10 pt chart labels, with standardized spacing for page titles, section headings, and charts.

</details>

## Six rounds of review

Bob and I worked through six rounds of review over several weeks. The first focused on the text draft; the following rounds covered progressively more of the report, from sample pages to the full 28-page layout. After each round, I tracked comments against the affected pages, made the revisions, and returned a single merged PDF for the next review.

The analysis continued to evolve during layout, so I had to rebuild every chart at least once using updated data.

<figure>
  <img
    src="/media/games-for-life-report/review-rounds.webp"
    alt="A timeline of six review rounds: November 18, a text draft with comments in the draft; December 1, first sample pages; December 4, pages 1 to 17 with new analysis; December 7, updated written notes; December 10, a review meeting on pages 1 to 17; December 15, all 28 pages."
    width="1872"
    height="462"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The six review rounds, from the initial text draft on November 18 to the full 28-page layout on December 15.</figcaption>
</figure>

## Choosing a chart for each kind of question

I grouped the survey data into four types and chose a chart form for each.

<figure>
  <img
    src="/media/games-for-life-report/chart-forms.webp"
    alt="Four panels, each with a small placeholder chart and two labels. Comparison between two groups: paired purple and teal columns, with one template and one scale when a comparison spans facing pages. Question with one answer per person: stacked 100% bars with a separate whole-sample bar last. Frequency or impact scale: bars from 0 to 100% in three shaded levels. Average score against earlier studies: dots on a common scale with a dashed line for this study’s average."
    width="1872"
    height="1061"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Four survey data types, each matched to a chart form. All examples use placeholder data.</figcaption>
</figure>

For questions with one answer per person, I tested waffle charts and a treemap before returning to bars. The waffle chart felt cluttered, while the treemap used space inefficiently and made values harder to compare. The final design uses 100% stacked bars for each respondent group, followed by the full sample. Two overlapping brackets beneath the full-sample bar show two ways of grouping the answers, with the middle option shared. Each bracket leads to a separate panel: one summarizes the corresponding group, while the other presents a follow-up question asked only of those respondents.

<figure>
  <img
    src="/media/games-for-life-report/chart-shares-before-after.webp"
    alt="Two versions of a one-answer question with placeholder data, one above the other. The first is a treemap of three option columns split by group, where the smallest group becomes thin strips. The second shows 100% bars for Groups A to C and a thicker bar for all respondents. Under that bar, one bracket spans Options 1 and 2 and an overlapping bracket spans Options 2 and 3; arrows lead from them to a panel of key points and to a panel for a follow-up question asked only of those respondents."
    width="1872"
    height="1590"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A one-answer question, redesigned from a treemap to 100% stacked bars. Two overlapping brackets on the full-sample bar show alternative groupings, each linked to a group summary or a follow-up question for the corresponding respondents.</figcaption>
</figure>

For frequency and impact scales, I initially used a pair of dots for each item, a format unlike the other charts in the report. At the December 10 review, faculty feedback was that the gap between the dots drew too much attention and made the values harder to interpret. Bob suggested full-range bars with a label in each level. I applied the same row structure and 0–100% scale to both frequency and impact pages, making them easier to compare across the spread.

<figure>
  <img
    src="/media/games-for-life-report/chart-scale-before-after.webp"
    alt="Two versions of the same placeholder chart, one above the other. The first shows five items as pairs of dots, a filled dot and an open circle joined by a line, on an axis that stops at 60%. The second shows the same five items as numbered bars from 0 to 100%, each split into three shaded levels with an XX% label inside every level, under a chart title."
    width="1872"
    height="1521"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A frequency-scale question, redesigned from paired dots to full-range 100% stacked bars with labels in each level.</figcaption>
</figure>

<details>
<summary>Chart construction details</summary>

Where a chart’s meaning was not clear from the legend alone, I added a title above it. Segment values are rounded to keep labels and totals consistent with the figures cited in the text. For very small segments, I set a minimum display width so their labels would fit. Bob set the ranking: items are ordered by their strongest answer, and by severity on the impact page.

Even small adjustments matter. Gaps between stacked-bar segments remain exactly 1 pt, even when segment widths fall on fractional values. Percentage labels are centered and then shifted 1 pt to the right to compensate for the visual weight of the % sign. All dimensions and positions use whole- or half-point increments and align with the page guides.

<figure>
  <img
    src="/media/games-for-life-report/one-point-detail.webp"
    alt="A placeholder stacked bar with three segments labeled XX%. Two enlarged details show the 1 pt white gap between segments and a label moved 1 pt right of the segment’s center."
    width="1872"
    height="751"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A stacked bar with placeholder values, enlarged to show the 1 pt gaps between segments and the 1 pt rightward adjustment to percentage labels.</figcaption>
</figure>

</details>

## One color system for every chart

I organized the report’s colors as Figma variables: 43 swatches arranged in color ramps, plus 26 named roles for elements such as body text, surfaces, and chart series. Every page uses this shared system. Charts comparing two groups use purple and teal. The initial purple ramp appeared visually heavier than the teal at equivalent steps, so I adjusted it in OKLCH, matching each step for lightness and chroma.

<figure>
  <img
    src="/media/games-for-life-report/oklch-ramps.webp"
    alt="Three rows of six color swatches: a teal ramp, the purple ramp before correction, and the purple ramp after. Each swatch lists its OKLCH lightness and chroma; after correction, each purple step matches the teal step above it."
    width="1872"
    height="856"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The purple ramp before and after adjustment to match the teal ramp in OKLCH lightness and chroma.</figcaption>
</figure>

I then ran the entire report through a color-vision deficiency simulation using the Brettel (1997) model. The checks identified two dark reds and one gold as weak points. I compared alternatives side by side and adjusted those three colors, keeping key text at a contrast ratio of at least 4.5:1 under all three simulated conditions.

<figure>
  <img
    src="/media/games-for-life-report/color-vision-check.webp"
    alt="The same placeholder stacked column chart and note box shown four times: normal vision, protanopia, deuteranopia, and tritanopia. Numbered markers point to white text on two dark reds and gold text on light yellow, and each panel lists the three contrast ratios, all at 4.5:1 or above."
    width="1680"
    height="2292"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A placeholder chart shown under normal vision and three simulated forms of color-vision deficiency. Markers identify the two reds and the gold that were adjusted, with contrast ratios shown for each view.</figcaption>
</figure>

<details>
<summary>Color values and contrast checks</summary>

Three colors were adjusted after the color-vision checks:

- Red/5: #CA4E38 → #C04632
- Red/6: #A02624 → #962220
- Yellow/6: #996600 → #946200

The following table shows the contrast ratios for the three affected text and background combinations under normal vision and the three simulated types of color-vision deficiency.

<div class="table-scroll">

| Text and background | Normal vision | Protanopia | Deuteranopia | Tritanopia |
|---|---:|---:|---:|---:|
| White on red/5 | 5.04:1 | 6.53:1 | 4.56:1 | 5.05:1 |
| White on red/6 | 8.25:1 | 10.81:1 | 7.39:1 | 8.25:1 |
| Gold on light yellow | 4.83:1 | 5.16:1 | 4.62:1 | 4.79:1 |

</div>

All three combinations remained above the 4.5:1 contrast target in every tested condition. Contrast ratios were calculated using the Brettel (1997) simulation.

</details>

## Checking each chart from data to PDF

I checked every chart against the team’s analysis file. When a draft differed from a newer data file, I used the latest values and documented what had changed. When Bob’s feedback updated wording or figures, I applied his latest revisions without altering the underlying findings.

Python scripts handled chart generation, value checks, coordinate rounding, color-vision simulations, and PDF comparisons. Layout and position checks were carried out in Figma using the plugin API and visual inspection.

<figure>
  <img
    src="/media/games-for-life-report/chart-checking-flow.webp"
    alt="A flow of six numbered boxes: chart files drawn from the team’s data; values checked against the analysis file; positions rounded to whole points for import; pages laid out in Figma with whole and half points checked; a color-blindness check of contrast under three simulations; and PDF pages compared with the Figma export. A legend marks every step except the Figma layout as a Python script, and a note says steps 4 and 6 were repeated after each review round."
    width="1872"
    height="827"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The six-step chart-checking process, from source data to exported PDF. Python handled every step except the layout and position checks in Figma.</figcaption>
</figure>

<details>
<summary>The six-step checking process</summary>

The checking process followed six steps:

1. **Generate chart files.** Python scripts drew the charts from the team’s data.
2. **Verify values.** Each chart’s values were checked against the analysis file to catch discrepancies between drafts and updated data.
3. **Prepare positions for import.** Python rounded chart coordinates to whole-point values before importing them into Figma.
4. **Check the page layout.** In Figma, I checked page positions at whole- and half-point increments using the plugin API and visual inspection.
5. **Run color-vision checks.** The full report was tested under three simulated types of color-vision deficiency, with contrast ratios checked against the 4.5:1 target.
6. **Compare exported pages.** Python scripts compared the PDF pages with the Figma exports.

Steps 4 and 6 were repeated after each review round with Bob. Step 5 was run on the complete report.

</details>

## Handing over the file

Before my role ended in December, I reorganized the Figma file so the team could continue updating the report independently. Each of the 28 pages is a component, arranged in page order. A separate page contains instances for three output formats: single pages, reader spreads, and a booklet layout for print.

A dedicated style guide documents the color variables and text styles, with labels and documentation in English. I also prepared a Figma manual, a folder guide, a photo list with Adobe Stock IDs, and a reference list to support the handover.

<figure>
  <img
    src="/media/games-for-life-report/figma-structure.webp"
    alt="A diagram of the Figma file. A pages panel lists Edits, Final, and Style guide. Edits holds 28 page components as wireframes in two rows; Final shows the same pages as single pages, reader spreads, and booklet sheets; the style guide shows color ramps and text-style bars."
    width="1872"
    height="956"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The Figma file structure: 28 page components, 84 instances across three output formats, and a style guide for color variables and text styles. Page previews are shown as wireframes.</figcaption>
</figure>
