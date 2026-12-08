# History of Rally Racing Website (70 Years of Flat Out)

**Live site:** `https://YOUR-USERNAME.github.io/YOUR-REPO/`
**Repository:** `https://github.com/YOUR-USERNAME/YOUR-REPO`

## Project Description
A multi-page, interactive website exploring 70 years of stage rally: from 1950s endurance roots, through the wild Group B era, to today's hybrid Rally1 cars. Visitors can search and sort a data table, like legendary cars, take a quiz, switch between dark and light themes, and post on a fan wall.

## Team Members & Roles
| Name | Role |
|------|------|
| *Your Name* | Everything (HTML, CSS, JavaScript, content, deployment) |

*(If you worked in a team, list each member and what they built.)*

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home: intro, timeline cards, searchable/sortable era table |
| `origins.html` | Origins and Group B, YouTube embed, legendary car cards (like + read more) |
| `modern.html` | Hybrid Rally1 tech and a JSON-powered quiz |
| `contact.html` | Validated fan form and Fan Wall saved in localStorage |

## Folder Structure
```
project-root/
├── index.html
├── origins.html
├── modern.html
├── contact.html
├── styles.css      # external stylesheet (Flexbox, media queries, light/dark theme)
├── script.js       # all interactivity
├── data.js         # JSON data (eras, cars, quiz questions)
├── README.md
└── images/         # wrc-gravel, fifties, delta, rally1, stratos, motor, fuel (.jpg)
```

## Features
- Navigation bar on every page with active-page highlighting and a skip link
- Dark / light theme toggle (remembered with localStorage)
- Image lightbox: click any photo to enlarge, press Esc or click to close
- Era table generated from JSON with live search and sorting
- Legendary car cards generated from JSON, with "Read more" and a Like counter saved in localStorage
- Rally quiz from JSON questions with instant feedback and a saved high score
- Fan form with JavaScript validation (name, email pattern, required select, message length, live character counter), inline error messages and `preventDefault()`
- Fan Wall: posts are saved to localStorage, shown dynamically, and can be deleted or cleared
- Responsive layout with Flexbox and media queries

## How Course Concepts Are Demonstrated
| Concept | Where |
|---------|-------|
| Semantic HTML | `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`, table `scope` attributes, ARIA labels |
| External CSS, Flexbox | `styles.css`: `.flex-grid`, `.flex-card`, header/footer layout, CSS variables |
| Media queries | `@media (max-width: 768px)` stacks nav, cards and buttons |
| Functions, arrays, objects, loops, conditionals | `script.js` (`filter`, `sort`, `forEach`, `for...of`, `if/else`) |
| Events | `click`, `input`, `change`, `submit`, `keydown` listeners |
| DOM manipulation | Creating cards, table rows, quiz options, wall posts, lightbox; toggling classes |
| Form validation | `initFanForm()` in `script.js` |
| JSON / localStorage | `data.js` (JSON data); theme, likes, quiz high score and fan wall in localStorage |

## Deployment (GitHub Pages)
1. Create a GitHub repository and upload all files, including the `images` folder.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute, your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
4. Paste both URLs at the top of this README and submit the ZIP to Brightspace.
