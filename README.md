<<<<<<< HEAD
# Krunal Kaware: developer portfolio

React + Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Update the content

Almost all text, links, skills, projects and dates are in `src/data/portfolioData.js`.

- **Photo:** put an image in `src/assets/images/`, import it at the top of the data file and set `profile.photo`.
- **GitHub repo links:** add `repo: 'https://github.com/...'` to a project. The button appears automatically.
- **Certifications:** add entries to `certifications`. The section and its footer link appear automatically.
- **CGPA:** set `education[0].score`, for example `'CGPA: x.x / 10'`.
- **Resume:** replace `public/Krunal-Kaware-Resume.pdf`.

## Contact form

This site has no backend. To receive messages directly, create a form endpoint
(for example with Formspree), copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT`
and rebuild. Without it, submitting opens the visitor's email app with the message filled in.

## Deploy (Vercel)

Push the folder to GitHub, import the repository in Vercel and keep the detected Vite settings.
Add `VITE_FORM_ENDPOINT` under the project's environment variables if you use one.
=======
assignments/
├── assignment_3-_forms/
│   ├── basic/
│   ├── intermediate/
│   └── advanced/
│
├── assignment_4_html5/
│   ├── basic/
│   ├── intermediate/
│   └── advanced/
│
└── README.md
>>>>>>> d880d45dbf7f8858e70da51e37c0e69abb417243
