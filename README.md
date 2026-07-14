# CardVault — Full-Stack Card Directory

A production-ready full-stack web application built with **Next.js 15 App Router**, **Better Auth**, **MongoDB Atlas**, and **Tailwind CSS**. Manage and browse contact cards with role-based access control.

## Features

- **Authentication** — Email/password sign up, sign in, and logout via Better Auth with bcrypt password hashing
- **Role-Based Access** — `admin` (CRUD cards) and `user` (view only) roles stored in MongoDB
- **Protected Routes** — Server-side authorization on all admin and card routes
- **Admin Dashboard** — Modern glassmorphism UI with sidebar navigation
- **Card Management** — Create, edit, and delete cards with ImageBB image upload
- **Search & Filter** — Search by name and filter by district
- **Responsive Design** — Desktop, tablet, and mobile support
- **Dark/Light Mode** — System-aware theme toggle
- **Toast Notifications** — Success and error feedback via Sonner
- **Loading & Error States** — Skeletons, empty states, and error boundaries

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Full-stack React framework |
| JavaScript | Application language |
| Tailwind CSS | Styling |
| Better Auth | Authentication |
| MongoDB Atlas | Database |
| mongodb (official driver) | Database access (no Mongoose) |
| React Hook Form + Zod | Form handling and validation |
| bcrypt | Password hashing |
| ImageBB API | Image hosting |
| Server Actions | Server-side mutations |

## Project Structure

```
card-directory/
├── src/
│   ├── actions/          # Server Actions (auth, cards)
│   ├── app/              # Next.js App Router pages
│   │   ├── admin/        # Admin dashboard routes
│   │   ├── api/auth/     # Better Auth API handler
│   │   ├── cards/        # Card directory (authenticated)
│   │   ├── login/        # Sign in page
│   │   ├── profile/      # User profile
│   │   └── signup/       # Sign up page
│   ├── components/
│   │   ├── admin/        # Dashboard, sidebar, forms
│   │   ├── auth/         # Login/signup forms
│   │   ├── cards/        # Card grid, filters, items
│   │   ├── layout/       # Navbar, footer, theme
│   │   └── ui/           # Reusable UI components
│   ├── database/         # MongoDB connection
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Auth, ImageBB, validations
│   ├── styles/           # Additional CSS
│   └── utils/            # Helpers and constants
├── .env.example
└── README.md
```

## Prerequisites

- **Node.js** 18.17 or later
- **npm** or **yarn**
- **MongoDB Atlas** account and cluster
- **ImageBB** API key ([api.imgbb.com](https://api.imgbb.com/))

## Installation

### 1. Clone and install dependencies

```bash
cd card-directory
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `MONGODB_DB_NAME` | Database name (default: `card-directory`) |
| `BETTER_AUTH_SECRET` | Random secret, minimum 32 characters |
| `BETTER_AUTH_URL` | App URL (e.g. `http://localhost:3000`) |
| `NEXT_PUBLIC_APP_URL` | Public app URL (same as above for local dev) |
| `IMGBB_API_KEY` | ImageBB API key for image uploads |

Generate a secure secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Set up MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist your IP address (or use `0.0.0.0/0` for development)
4. Copy the connection string into `MONGODB_URI`

Better Auth automatically creates the `users` collection (plus session/account/verification collections). Your app uses the `cards` collection for card data.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Sign Up / Sign In

1. Visit `/signup` to create an account
2. Every new user automatically receives `role: "user"`
3. Sign in at `/login` to access the card directory

### Promote a User to Admin

Update the user's role directly in MongoDB Atlas:

1. Open your cluster → **Browse Collections** → `users`
2. Find the user document
3. Set the `role` field to `"admin"`

Only admins can access `/admin` routes and perform CRUD operations on cards.

### Admin Dashboard

| Route | Description |
|---|---|
| `/admin` | Dashboard home |
| `/admin/create` | Create a new card |
| `/admin/manage` | List, edit, and delete cards |

### Card Fields

**Required:** Image, Name, District, Address, Phone Number, Blood Group

**Optional:** Facebook, Instagram, LinkedIn, Email

Images are uploaded to ImageBB; only the returned URL is stored in MongoDB.

## Security

- Admin routes protected with server-side `requireAdmin()` checks
- Card CRUD operations verify admin role on every request
- User roles are never trusted from the client — always verified against MongoDB
- Role field has `input: false` to prevent client tampering during signup
- Middleware provides optimistic redirects; pages enforce full session validation

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Deployment

1. Set all environment variables in your hosting provider (Vercel, etc.)
2. Update `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to your production domain
3. Run `npm run build && npm run start`

## License

MIT
