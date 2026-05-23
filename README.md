# Appwrite Auth App

A React + Appwrite authentication system with a polished dark UI.

## Features

- Sign up / Sign in / Sign out
- Password recovery via email
- Protected routes (dashboard only accessible when logged in)
- Persistent sessions (survives page refresh)
- Responsive layout

## Setup

### 1. Create an Appwrite project

1. Go to [cloud.appwrite.io](https://cloud.appwrite.io) and create a free account.
2. Create a new project.
3. Under **Add a platform**, choose **Web** and set the hostname to `localhost`.

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your-project-id
```

Your Project ID is found in **Project Settings → Project ID**.

### 3. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project structure

```
src/
├── lib/
│   └── appwrite.js        # Appwrite client singleton
├── context/
│   └── AuthContext.jsx    # Auth state + actions (login, register, logout, recovery)
├── components/
│   ├── AuthLayout.jsx     # Shared card layout for auth pages
│   ├── InputField.jsx     # Input with password toggle
│   └── Button.jsx         # Primary button with loading state
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ForgotPasswordPage.jsx
│   └── DashboardPage.jsx
├── App.jsx                # Routes + protected/guest route guards
├── main.jsx
└── index.css              # All styles (dark theme)
```
