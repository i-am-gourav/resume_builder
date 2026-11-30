# Resume Builder

A clean, lightweight, 100% client-side Resume Builder web application that lets you enter your details through a structured form, see an instant live A4 preview, customize templates and section order, and export a selectable-text PDF—without any backend, database, or internet dependency after loading.

## Features

- **Live A4 Preview**: Updates immediately as you type, automatically hiding empty sections and supporting multi-page resumes with zoom controls (`+`, `−`, `Fit`).
- **Three Distinct Templates**:
  - **Modern Professional** — Clean sans-serif typography with blue accents and crisp section dividers.
  - **Minimal ATS** — Black-and-white linear layout optimized for readability and ATS parsing.
  - **Stylish Creative** — Deep-teal accent banner header with left-accented section headings.
- **Drag-and-Drop Section Ordering**: Rearrange resume sections (`Summary`, `Experience`, `Education`, `Projects`, `Skills`, `Achievements`, `Certifications`, `Positions of Responsibility`) via drag-and-drop or up/down buttons.
- **Dynamic Sections**: Add and remove entries for Education, Experience, Projects, Achievements, Certifications, Positions of Responsibility, and Skills (Technical Skills, Programming Languages, Tools & Technologies, Other Relevant Skills).
- **Native A4 PDF Export**: Uses browser-native printing (`@media print` and `@page { size: A4 portrait; }`) to export selectable-text PDFs while hiding all editor controls.
- **Save & Load JSON**: Export your entire resume (including selected template and section order) to a local `.json` file and restore it anytime.
- **Offline-Ready & Private**: Zero backend, analytics, or external API calls. Includes `localStorage` auto-save and a cache-first Service Worker (`sw.js`) for offline use.

## Project Structure

- `index.html` — Application shell, editor form, and live preview container.
- `styles.css` — Responsive UI layout, A4 sheet styling, and `@media print` rules.
- `templates.css` — Styles for the Modern Professional, Minimal ATS, and Stylish Creative templates.
- `app.js` — Client-side state, form rendering, drag-and-drop reordering, JSON save/load, and Service Worker registration.
- `sw.js` & `manifest.json` — Offline caching and web app manifest.

## Getting Started

Serve the directory over HTTP (required for Service Worker offline caching):

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765` in your browser. You can also open `index.html` directly in any modern browser.
