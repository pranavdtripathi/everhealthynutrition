# EverHealthy Nutrition Academy, website

Static, multi-page site. No build step: open `index.html` in a browser and every link works.

## How it's organised

```
index.html               Home
courses.html             Six certifications (index)
mastery.html             Eight 6-week mastery programs (index)
specialisations.html     Specialisations + micro-certifications (index)
program-<id>.html       One page per program (23), generated from the same layout, content from js/data.js
conditions.html          Learn by condition (index)
library-<id>.html       One page per health-topic case library (6)
privacy/terms/refund/disclaimer.html   Policy pages
404.html                 Not-found page (configure as the host's error page)
sitemap.xml, robots.txt  Search-engine files (domain: everhealthynutrition.com)
certification.html       Exams, badges, sample certificates, credential verification
about.html               Story, founder, faculty, healing team
book.html                Discovery call + diet consultation forms

css/site.css             All styling, design tokens at the top (:root)
js/data.js               All content: programs, conditions, faculty, FAQs, images (window.EH)
js/site.js               Header/footer markup + shared behaviour and card renderers (window.EHUI)
assets/                  Logos
reference/               Client-supplied source copy (website + course content)
archive/                 Superseded wireframes and hi-fi prototype, reference only
uploads/                 Original client files (docx, PDF, screenshots)
```

## Editing rules of thumb

- **Change copy for a program or condition** → `js/data.js`. Nothing else. Both index pages and detail templates read from it.
- **Change colours, type or spacing** → the `:root` token block at the top of `css/site.css`.
- **Change nav, footer or the announcement bar** → `js/site.js` (the `NAV` array and the header/footer templates).
- **Add a page** → copy an existing page, set `<body data-page="…">` so the nav highlights correctly, keep the `js/data.js` + `js/site.js` script tags at the bottom.
- Photography is loaded from Unsplash URLs defined in `js/data.js` (`img`, `progImg`, `condImg`). Swap those for real photography when it's available.
