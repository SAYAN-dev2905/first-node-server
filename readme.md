# Task 31 — Node.js HTTP Server

A lightweight backend server built with Node.js's native `http` module, implementing basic URL-based routing, HTML responses, and auto-reloading during development via `nodemon`.

## Overview

`server.js` listens on port `4000` and sets the `Content-Type` header to `text/html`. Incoming requests are routed using `req.url`:

- `/home` — Returns `<h1>Home Page</h1>`
- `/about` — Returns `<h1>About Us</h1>`
- `/contact` — Returns `<h1>Contact Us</h1>`
- Any other path — Returns an HTML document containing navigation links to `/home`, `/about`, and `/contact`

## Project Structure

- `server.js` — HTTP server initialization, routing logic, and HTML response templates
- `dummy.html` — Auxiliary HTML file
- `package.json` — Project metadata, dependencies, and npm scripts
- `package-lock.json` — Dependency lockfile
- `readme.md` — Project documentation

## Getting Started

### Prerequisites

- Node.js (v24.x tested)
- npm

### Installation & Execution

1. Install dependencies:
   
   npm init
   npm i nodemon
2. Execution:
    npm run dev