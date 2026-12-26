# Abdullah Irfan's portfolio

A single-page portfolio built with Next.js, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Adding a project

1. Put a screenshot in `public/projects/`.
2. Add an entry to `projects` in `src/lib/site.ts`. The first one gets the large tile.

Contact details and the skills list are in the same file.

## Contact form

Messages are sent with [Resend](https://resend.com). Set these in `.env.local`, and in the
Vercel project's environment variables:

| Variable | Needed | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Without it, the form tells visitors to email instead. |
| `CONTACT_FROM` | No | Sender address on a domain verified in Resend. |

Without `CONTACT_FROM`, mail is sent from Resend's test address, which only delivers to the
email address of the Resend account itself.
