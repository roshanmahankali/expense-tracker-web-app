# 💸 Expense Tracker

## Problem
Helps users monitor, categorize, and analyze their daily spending in one place.

## Tech Stack
<<<<<<< HEAD
| Layer      | Technology           |
|------------|----------------------|
| Frontend   | HTML, CSS, JavaScript |
| Backend    | Node.js + Express    |
| Database   | MySQL                |
| Charts     | Chart.js             |
=======

| Layer    | Technology            |
| -------- | --------------------- |
| Frontend | HTML, CSS, JavaScript |
| Backend  | Node.js, Express.js   |
| Database | MySQL                 |
>>>>>>> 3165565 (feat: initial project setup with gitignore and documentation)

## Features
- Add, edit, and delete expense entries
- Filter expenses by category and month
- Summary cards (total, this month, record count, top category)
- Doughnut chart for spending by category
- Bar chart for monthly spending trends
- Responsive mobile design
- Toast notifications for user feedback
- Smooth modal animations for editing

## Folder Structure
```
expense-tracker/
├── backend/       → Express server, DB connection, API routes
├── frontend/      → Single-page HTML app (index.html)
├── database/      → SQL schema + sample data export
└── README.md
```

## How to Run
1. Import `database/expense_tracker.sql` into MySQL
2. Edit `backend/.env` with your DB credentials
3. Run `cd backend && node server.js`
4. Open `http://localhost:3000`

## Challenges
[Write 4–5 sentences here about what was hard and how you solved it — tutors love this section]