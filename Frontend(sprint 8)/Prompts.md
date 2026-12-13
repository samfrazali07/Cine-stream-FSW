# Prompts.md — AI-Assisted Development Log

This file documents how AI tools were used while building **Cine-Stream**.

> **This is a template.** Every entry below is intentionally empty. Fill it in with the
> prompts you actually used — nothing here has been invented on your behalf.

## How to use this file

- Add one entry per meaningful prompt (or short series of prompts) under the matching section.
- Paste the prompt **as you wrote it**. Summarise long AI answers instead of pasting them.
- Record what you kept, what you changed and what you learned — that is the valuable part.
- **Remove secrets first.** Never paste your OMDb API key or the contents of `.env`.
- Delete the sections you did not need, and add new ones if your work does not fit.

### Entry template

Copy this block for every new entry:

```markdown
### <short title>

- **Date:**
- **Tool / model:**
- **Goal:** what I was trying to achieve
- **Prompt:**

  > paste the exact prompt here

- **Result:** what the AI produced (short summary)
- **What I kept / changed:**
- **What I learned:**
```

---

## 1. Requirements analysis

_Prompts used to understand the brief, plan the features and decide the scope._
_Tip: the first entry is usually the initial project brief you gave the assistant._

<!-- Add your entries here -->

---

## 2. UI architecture

_Prompts about the page layout, the component breakdown, routing and the visual design._

<!-- Add your entries here -->

---

## 3. OMDb API integration

_Prompts about endpoints, parameters, response shapes, error messages and the service layer._

<!-- Add your entries here -->

---

## 4. Search debugging

_Prompts used to investigate and fix problems with the search feature._

<!-- Add your entries here -->

---

## 5. Infinite scroll debugging

_Prompts about IntersectionObserver, pagination, duplicate results and "load more" issues._

<!-- Add your entries here -->

---

## 6. Debouncing implementation

_Prompts about the custom debounce utility, the 500 ms delay and cancelling stale requests._

<!-- Add your entries here -->

---

## 7. Favorites persistence

_Prompts about localStorage, React Context / custom hooks and preventing duplicates._

<!-- Add your entries here -->

---

## 9. Fullstack Integration (Sprint 11)

### Integration Analysis
- **Date:** 2026-12-11
- **Tool / model:** Gemini-3-Flash-Preview
- **Goal:** Analyze existing Sprint 8 Frontend and Sprint 10 Backend to plan integration.
- **Prompt:** "Inspect both existing projects, understand their folder structures, dependencies, API routes, MongoDB models, and existing functionality. Create a clean integration architecture while keeping frontend and backend in separate folders."
- **Result:** Identified OMDb service in frontend and Mongoose schemas (Post, User) in backend. Planned the "My Library" section.

### Backend Configuration & CORS
- **Date:** 2026-12-11
- **Goal:** Connect React to Express and handle CORS.
- **Prompt:** "Configure CORS properly in Express. Install cors if it is not already installed. Allow the frontend development origin. Use environment variables for API and Frontend URLs."
- **What I learned:** How to configure specific CORS options for multiple origins and handle multipart/form-data.

### Full CRUD & Image Upload
- **Date:** 2026-12-11
- **Goal:** Build the My Library section with image upload to Cloudinary.
- **Prompt:** "Build a complete content management section named 'My Library'. Implement GET, POST, PUT, DELETE. Configure multer and Cloudinary on the backend to accept images and save URLs in MongoDB."
- **Result:** Created `Library.jsx` with a complex form using `FormData`. Updated backend `postController` to handle `req.file`.

### UI/UX Polish
- **Date:** 2026-12-11
- **Goal:** Ensure "My Library" matches Cine-Stream's visual identity.
- **Prompt:** "Preserve the original Cine-Stream design. Create a professional dashboard experience with navigation links, loading indicators, and success/error notifications."
- **What I changed:** Used CSS variables from the existing `index.css` to ensure color consistency and added smooth transitions for the library cards.


## 9. Deployment troubleshooting

_Prompts about environment variables, the production build, Vercel and routing on refresh._

<!-- Add your entries here -->

---

## Reflection (optional)

- Which prompts worked best, and why?
- Where was the AI wrong or incomplete, and how did I notice?
- What would I ask differently next time?
