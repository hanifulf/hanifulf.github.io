# Haniful Fikri — Software Developer Portfolio

Static, responsive, bilingual (English/Indonesian) portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Personalize before publishing
1. Add your portrait as `assets/images/profile.jpg` (square or portrait image works best).
2. Add your CV PDF as `assets/documents/cv.pdf`.
3. Replace the generic GitHub profile links in `index.html` with the exact repository links when ready.
4. Review project descriptions, years, and technologies so every detail accurately reflects the final project.
5. Update the page title and description in the `<head>` if desired.

The profile image has a built-in initials fallback. The CV button expects the file path above.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and push this folder's contents to its root.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: `None`; Build command: leave empty; Build output directory: `/`.
5. Deploy. Cloudflare will provide a public `*.pages.dev` URL.

No build step or backend is required.
