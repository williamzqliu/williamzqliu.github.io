---
title: "Games for Life Website"
year: 2026
dates: "Sep 2026 – Dec 2026"
blurb: "A new website for Northeastern’s Games for Life team, rebuilt around its games and made accessible for the older players it studies."
tags: ["information-design"]
tracks: ["design"]
category: "interfaces-experiences"
published: true
draft: false
stack:
  - WordPress
  - HTML
  - CSS
  - JavaScript
links:
  demo:
    href: "https://gamesforlife.sites.northeastern.edu/"
    label: "Live Site"
cover:
  # The live home page, 1440 wide with the scrollbar gutter cut and the
  # Northeastern bar above the navigation cropped off. The hero is a video;
  # this is the frame at 2.5 seconds, chosen by the user for the fuller view of
  # both faces. The head shows it as it is. The card floats it, with a soft
  # shadow, on a dark charcoal plate (64, 66, 72) at 1/1.1 of the frame,
  # centred, so the row's 1.1 hover zoom brings the screenshot to exactly the
  # full frame. Where the row does not zoom (touch screens, reduced motion) the
  # card shows the plain screenshot instead.
  wide: "/media/games-for-life/cover-card.webp"
  wideStill: "/media/games-for-life/home-desktop.webp"
  heroWide: "/media/games-for-life/home-desktop.webp"
  heroWhole: true
  tone: "dark"
  alt: "The Games for Life home page on a desktop screen: the team’s logo and introduction over a video still of two smiling people playing a console game, with a red See our work button."
  caption: "The new homepage, launched December 20, 2026."
quickFacts:
  - label: "Role"
    value: "Information architecture, web design, and front-end implementation"
  - label: "Outcome"
    value: "17-page website, launched December 20, 2026"
credits:
  skills:
    - Information architecture
    - Web design
    - Accessibility review
  tools:
    - WordPress block editor
    - HTML, CSS, and JavaScript
    - Chrome DevTools and Lighthouse
  team:
    - group: Website design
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
  note: "The research, data, findings, games, photos, and videos are from the Games for Life team. I designed and built the website and verified every change. AI tools, including Claude Code, assisted with parts of the development process."
  collapse: false
---

## Put games at the center

Games for Life at Northeastern University studies play across the lifespan and develops games and experiences for players often overlooked by the industry. To bring its games and research to a wider audience, I worked with the team from September to December 2026 to redesign its website. Alongside the website, I also designed the team’s 2026 Industry Report, covered in [a separate case study](/work/games-for-life-report/).

Before the redesign, the homepage opened with a mission statement and statistics. Four projects appeared farther down the page, and games had no dedicated place in the navigation.

I reorganized the homepage around what the team makes. A video of players now opens the page, followed by featured work that places games alongside research reports. I also added dedicated Games and News tabs, giving visitors more direct access to the team’s games, research, and recent activities.

<figure>
  <div class="media-pair" data-stack style="--pair-split: 1.459fr 0.462fr">
    <video
      src="/media/games-for-life/home-featured-carousel.mp4"
      poster="/media/games-for-life/home-featured-carousel-poster.webp"
      width="1424"
      height="976"
      muted
      loop
      playsinline
      controls
      preload="none"
      data-controls
      aria-label="The Featured work row on the home page on a desktop screen: the pointer presses the next arrow three times, and the cards move along one at a time from Restless, the 2025 industry report, and Brukel to SAGE, Embrace, and eBee, with See all games and See all research buttons below."
    ></video>
    <video
      src="/media/games-for-life/home-phone-scroll.mp4"
      poster="/media/games-for-life/home-phone-scroll-poster.webp"
      width="780"
      height="1688"
      muted
      loop
      playsinline
      controls
      preload="none"
      data-controls
      data-phone-hidden
      aria-label="The home page on a phone, scrolling down: a swipe up from the opening video to Featured work, then a second one on to Latest news."
    ></video>
  </div>
  <figcaption>Featured work below the opening video<span data-phone-hidden>, alongside the homepage on a phone</span>.</figcaption>
</figure>

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/home-before.webp"
      alt="Before: the old home page, with a five-item navigation and a long mission statement over a video still of two people playing a console game."
      width="1425"
      height="852"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/home-after.webp"
      alt="After: the new home page, with the team’s logo, a shorter introduction, a See our work button, and a seven-item navigation that includes Games and Research."
      width="1425"
      height="852"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old home page, left, and the new one, right" />
  </div>
  <figcaption>Before and after: the old homepage on the left and the redesigned homepage on the right.</figcaption>
</figure>

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/games-before.webp"
      alt="Before: the Featured Projects section of the old home page, four cards for SAGE, Brukel, eBee, and Embrace, each with an image, an underlined title, and a long paragraph of description."
      width="1425"
      height="1192"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/games-after.webp"
      alt="After: the Games page, with a side menu for Digital Games and Board Games, and entries for Restless, Brukel, and Embrace, each with a screenshot, a short description, genre and platform tags, and for Brukel a list of awards."
      width="1425"
      height="1192"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old Featured Projects section, left, and the new Games page, right" />
  </div>
  <figcaption>Before and after: on the old homepage, games were among four featured projects. The new Games page gives each entry the same format: genre, platform, description, and awards.</figcaption>
</figure>


I also separated the sign-up and contact routes by audience. The old site used a shared mailing-list form for the homepage and Get Connected! page, while its Contact Us page directed older players, researchers, developers, and students to a single message form.

The new homepage has a short mailing-list sign-up, while Get involved gives players, families, students, and developers a dedicated way to sign up for studies and updates. Contact now offers three paths: players and families are directed to Get involved; researchers, developers, and partners can use a collaboration form; and journalists reach the same form with Media inquiry already selected.

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/contact-before.webp"
      alt="Before: the old Contact Us page, headed Help Us Make Better Games for Everyone!, with one introduction addressed to older gamers, researchers, game developers, and students, above a single form for name, email, subject, and message."
      width="1424"
      height="960"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/contact-after.webp"
      alt="After: the new Contact page, headed Get in touch, with three cards for players and families, for researchers, developers, and partners, and for journalists and media, above a form that asks what the message is about."
      width="1424"
      height="960"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old Contact Us page, left, and the new Contact page, right" />
  </div>
  <figcaption>Before and after: the old Contact Us page used one message form for all visitors. The new page opens with three cards: one for players and families, one for researchers, developers, and partners, and one for journalists and media.</figcaption>
</figure>

<details>
<summary>Form behavior and accessibility</summary>

The redesign replaced two shared forms with three separate forms, each with its own entry point: the homepage, Get involved, and Contact. The Get involved form retains the seven self-description options from the previous site.

Form labels are 18 px. Empty submissions trigger written error messages for individual fields rather than relying on color alone, and links have tap targets of at least 44 px. Unfinished form drafts remain in the current browser tab for 30 minutes before being cleared, so contact details are not left behind on shared computers.

</details>

## Make the team’s work easier to find

The old site showed only part of the team’s work. I gathered its public work related to the initiative, going back to 2008, and brought together research papers, talks, press coverage, games, awards, and grants. I compiled 95 resources and selected 90 for the new site.

<div class="stat-strip">
  <div class="stat-strip__cell">
    <p class="stat-strip__value">95</p>
    <p class="stat-strip__label">Resources collected</p>
    <p class="stat-strip__note">Public work gathered from 2008 onward.</p>
  </div>
  <div class="stat-strip__cell">
    <p class="stat-strip__value">90</p>
    <p class="stat-strip__label">Selected for the site</p>
    <p class="stat-strip__note">Resources prepared for publication.</p>
  </div>
</div>

I expanded the navigation from five items to seven tabs and 17 pages. Games and News became separate destinations, while the Research section grouped materials into projects, reports, guides, papers, articles, and related publications. Research pages are organized by year, with recent key papers marked as Featured.

Each research entry follows a consistent format: a title linked to its source or DOI, the publication venue, resource type, and authors, with Games for Life team members highlighted in bold.

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/papers-before.webp"
      alt="Before: the old Publications page, a single column of entries with large underlined titles, author lines, and long descriptions."
      width="1425"
      height="1120"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/papers-after.webp"
      alt="After: the new Papers page, with a side menu of research pages and years, and entries that each show a date, a linked title, the venue, the type, and the authors with team members in bold."
      width="1425"
      height="1120"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old Publications page, left, and the new Papers page, right" />
  </div>
  <figcaption>Before and after: the old Publications page on the left and the new Research section on the right.</figcaption>
</figure>

<figure>
  <img
    src="/media/games-for-life/ia-before-after.webp"
    alt="Two columns. Old site, five items: Home, Publications, Our Team, Get Connected!, and Contact Us, each with an arrow to its new tab. New site, seven tabs and 17 pages: Home; Games, new, one page with Digital Games and Board Games; Research, with Projects, Papers, Reports, Articles, Guides, Related Papers, and the 2025 report; News, new, with Updates &amp; Events, In the Media, and Talks &amp; Videos; Team, with Team, Affiliates and Partners, and Our Imperative; Get involved; and Contact."
    width="1872"
    height="916"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The site grew from five navigation items to seven tabs and 17 pages. Games and News became new sections.</figcaption>
</figure>

<details>
<summary>How the resource list was built</summary>

I collected the team’s publicly available work in batches, checking each batch on the website before adding the next. I used scripts to check links, publication dates, and author lists against Crossref, OpenAlex, and arXiv, then verified dates manually where those sources had no record.

Where the old site already provided descriptions of papers or articles, I preserved the team’s wording. The old site had reproduced three news stories in full; the new In the Media section links directly to the original publications instead.

</details>

## Design for older players and readers

Because the team’s work centers on older players, I treated accessibility as a core design requirement rather than a final layer of polish. The site needed to be easy to read, navigate, and use across different devices and abilities.

I set minimum text sizes of 18 px and aimed for WCAG AA color contrast. Navigation links and interactive controls are at least 44 px tall, with visible focus indicators for keyboard users. The homepage video includes a pause control and starts paused for visitors whose systems request reduced motion.

I checked 12 of the 17 pages against these requirements on desktop and mobile, then fixed every issue found.

<figure>
  <img
    src="/media/games-for-life/a11y-details.webp"
    alt="Four close-ups from the live home page: the navigation with a red focus ring around the Games tab; the introduction paragraph in large white text; the red See our work button; and the round pause button over the hero video."
    width="1872"
    height="1050"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Close-ups from the live homepage showing navigation, text, button, and video controls.</figcaption>
</figure>

## Bring the 2025 report to the web

The team’s 2025 industry report was available only as a downloadable PDF through Northeastern’s repository, limiting how easily people could reach its findings. The team wanted the research to reach a wider audience, so I brought the report directly to the team’s website as a web publication. Visitors can now [browse it online](https://gamesforlife.sites.northeastern.edu/report-2025/), including on phones, without downloading the full document.

I rebuilt the report as a web page, translating its layouts and charts for online reading. Three charts had no printed values, so I recreated their visual forms from the shapes in the PDF without inferring or adding numbers the report did not provide.

I also used an AI design-review tool to critique an earlier web version. After evaluating its suggestions, I adopted three changes: placing key findings at the top in the report’s original wording, adding a contents bar that marks the current section, and removing tables that repeated information already shown in charts.

<figure data-width="prose">
  <div class="media-pair" style="--pair-split: 1fr 1fr">
    <img
      src="/media/games-for-life/report-phone-top.webp"
      alt="The top of the 2025 report web page on a phone: the report title, a Get the full report link, the cover, and a Back button beside a Contents menu."
      width="780"
      height="1688"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/report-phone-chart.webp"
      alt="A bar chart on the report page on a phone: platform preference for Mobile, Console, PC, and VR, each bar labeled with its percentage."
      width="780"
      height="1688"
      loading="lazy"
      decoding="async"
    />
  </div>
  <figcaption>The report on a phone: its opening page on the left and a bar chart on the right.</figcaption>
</figure>

<details>
<summary>Making the charts work on the web</summary>

The bar charts are built from HTML tables, with a script styling the table cells as bars. This keeps the underlying values available as text rather than turning the charts into images, making the data accessible to screen readers and available to search engines.

For three charts without printed numerical labels, I recreated the bars from their proportions in the original PDF. I preserved their visual appearance without estimating missing values or presenting inferred numbers as reported findings.

</details>

## Make the site easy to maintain

The site needed to remain manageable after my role ended. Early in the build, each page carried its own copies of the styles and scripts, so a shared change had to be repeated across 17 pages. I consolidated them into two shared WordPress patterns: one for styles and one for scripts. Each page uses both, while teammates can continue editing ordinary content blocks. Stored page content fell from 1,977 KB to 295 KB.

Before launch, I tested the site across page widths and interaction states, identifying seven regressions and fixing all of them. I also checked the live site against the staging version before switching over.

<div class="media-pair" data-stack style="--pair-split: 1fr 0.896fr">
  <figure>
    <img
      src="/media/games-for-life/handoff-patterns.webp"
      alt="Before: seventeen page tiles, each holding its own copy of styles and scripts, 1,977 KB of stored page content. After: two shared WordPress patterns, a style pattern and a script pattern, used by every page, 295 KB."
      width="900"
      height="900"
      loading="lazy"
      decoding="async"
    />
    <figcaption>Each page used to keep its own copy of the styles and scripts. Now all 17 pages share two patterns.</figcaption>
  </figure>
  <figure>
    <img
      src="/media/games-for-life/handoff-tests.webp"
      alt="A grid of 17 pages by 17 screen widths. Each cell was tested in five states, default, hover, keyboard focus, press, and open menu, on desktop and on touch screens, with six widths repeated under reduced motion. Seven regressions were found and fixed before launch."
      width="900"
      height="1004"
      loading="lazy"
      decoding="async"
    />
    <figcaption>I checked all 17 pages at 17 screen widths and in five interaction states.</figcaption>
  </figure>
</div>

I launched [the new site](https://gamesforlife.sites.northeastern.edu/) on December 20, 2026. Because the two WordPress sites had no tool for copying pages between them, I archived the old site and rebuilt the 17 pages and two shared patterns on the live site. I compared the logged-out live pages with staging element by element and prepared a handover guide explaining how the pages and patterns fit together, which IDs belong to each page, and what not to delete.

<details>
<summary>Testing and launch</summary>

The regression test covered all 17 pages at 17 screen widths, or 289 page-width combinations. Each was checked in five interaction states: default, hover, keyboard focus, press, and open menu. The tests covered desktop and touch screens, with six widths checked again under reduced-motion settings. The test identified seven regressions, all fixed before launch.

The staging and live WordPress sites had no direct page-transfer tool. I therefore rebuilt each page and both shared patterns on the live site individually. Afterward, I compared the two versions while logged out, checking the pages element by element. The handover guide documents the shared patterns, page IDs, and elements that should not be deleted.

</details>
