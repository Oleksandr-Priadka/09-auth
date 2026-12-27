# NoteHub

Notes app with user accounts. Sign up, write notes, sort them by tag and find them by keyword.

**[Live demo](https://09-auth-five-iota.vercel.app)**

## Features

- Sign up, sign in and sign out with cookie sessions
- Private pages: guests are redirected to the sign-in page
- Create and delete notes, open a note in a modal window or on its own page
- Filter by tag, search by keyword, pagination
- The note form keeps your draft while you move between pages
- Profile page with an editable username

## Tech stack

- **Framework:** Next.js 16 (App Router, parallel and intercepting routes)
- **Language:** TypeScript
- **Server data:** TanStack Query, Axios
- **Client state:** Zustand
- **Styles:** CSS Modules

## How authentication works

1. The browser sends requests to route handlers in `app/api`, and they forward them to the backend.
2. The backend returns session tokens, which the route handlers save as cookies.
3. `proxy.ts` checks the cookies before `/notes` and `/profile` open, and refreshes the session when the access token has expired.

## Run locally

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Oleksandr-Priadka/09-auth.git
   cd 09-auth
   npm install
   ```

2. Create a `.env.local` file:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

3. Start the app and open `http://localhost:3000`:

   ```bash
   npm run dev
   ```

The backend is a study API provided by GoIT.

## Author

Oleksandr Priadka: [GitHub](https://github.com/Oleksandr-Priadka) · [LinkedIn](https://www.linkedin.com/in/oleksandr-priadka/)
