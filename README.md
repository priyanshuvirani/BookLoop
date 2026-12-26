# BookLoop

A simple place to pass books on.

BookLoop is a small web app I built to solve a problem I kept running into: my shelf was full of books I'd already read, and I didn't know anyone who wanted them. Instead of letting them sit there, I wanted a way to swap them with other readers — no money, no middlemen, just books moving from one person to the next.

So I built this.

---

## What it does

- **List a book** — add a title, author, a photo, and a quick note on its condition
- **Browse the shelf** — see what other readers have listed
- **Make an offer** — offer one of your books in exchange for one you want
- **Swap and review** — once the exchange is done, leave a review for the other reader
- **Track your history** — see everything you've traded, with reviews attached

There's no payment system, no shipping integration, nothing complicated. It's just readers trading books with each other.

---

## Why I built it

Honestly, it started as a learning project. I wanted to build something with React that wasn't another to-do app, and books felt like a good fit — they have real structure (titles, authors, conditions, owners), they have a natural flow (list → offer → exchange → review), and they're something I actually care about.

The more I worked on it, the more I liked the idea. A book you've finished shouldn't just sit on a shelf. Someone else should get to read it.

---

## Tech stack

**Frontend**
- React (with Vite)
- React Router for navigation
- Context API for auth state
- Plain CSS — no UI library, I wanted to design it myself

**Backend**
- Node.js + Express
- MongoDB with Mongoose
- JWT-based auth
- Multer for book cover uploads

I kept the stack deliberately boring. Nothing exotic, nothing I'd have to explain to someone six months from now.

---
