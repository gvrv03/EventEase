This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# EventEase

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values from your Appwrite
project's Console. `.env.local` is ignored by Git and should not be committed.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APPWRITE_ENDPOINT` | Yes | Exact API endpoint shown in Appwrite Console → Project settings → Integrations/API. It must match the region where the project was created (for example `https://<region>.cloud.appwrite.io/v1`). |
| `NEXT_PUBLIC_PROJECTID` | Yes | Appwrite project ID. Used by both the browser and server SDKs. |
| `NEXT_PUBLIC_DATABASEID` | Yes | Database ID used for document operations. |
| `NEXT_PUBLIC_USERS_ID` | Yes | Collection ID for user profile documents. |
| `NEXT_PUBLIC_BUSINESS_ID` | Yes | Collection ID for business details. |
| `NEXT_PUBLIC_EVENT_CREATION_ID` | Yes | Collection ID for event documents. |
| `APPWRITE_API_KEY` | Yes for server-side user/admin operations | Secret Appwrite API key used by the Node SDK. Keep it server-only; do not add the `NEXT_PUBLIC_` prefix. |

Use the same endpoint for both browser and server SDK calls. A region mismatch
causes Appwrite to report that the project is not accessible in that region.
After changing `.env.local`, restart the Next.js development server. Phone
login also requires the appropriate authentication provider and web platform
hostname to be configured in the Appwrite Console.
