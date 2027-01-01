# AutoGroww website

Marketing site for AutoGroww, an AI automation and software studio. Built with Next.js.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Contact form

The form emails each enquiry to `contactEmail` in `src/lib/site.ts`, sending through the mailbox set in the `SMTP_*` variables.
Copy `.env.example` to `.env.local`, fill in the values, and set the same variables on your host.
`.env.local` is ignored by git; never commit real credentials.

## Editing content

Site name, contact email, headline numbers and all section copy live in `src/lib/site.ts`.
