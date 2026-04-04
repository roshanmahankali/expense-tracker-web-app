# Expense Tracker

## Project Title  
**Expense Tracker** – A web app to monitor, categorize, and analyze daily spending.

## Problem
Many users struggle to track daily expenses efficiently. This app centralizes spending data, allows category-based filtering, and provides visual insights, helping users make informed financial decisions.

## Tech Stack
| Layer      | Technology                  | Description                                             |
| ---------- | --------------------------- | ------------------------------------------------------- |
| Frontend   | HTML, CSS, JavaScript       | Single-page app with interactive UI                     |
| Styling    | CSS / Flexbox & Grid        | Responsive design and smooth transitions               |
| Routing    | Express.js                  | Handles backend routing and API endpoints              |
| Data       | MySQL                       | Stores expense entries and categories                  |
| Deployment | Node.js                     | Server runtime for hosting backend                     |

## Features
- Add, edit, and delete expense entries  
- Filter expenses by category and month  
- Summary cards (total expenses, monthly total, record count, top category)  
- Doughnut chart for spending by category  
- Bar chart for monthly spending trends  
- Responsive mobile-first design  
- Dark mode toggle  
- Toast notifications for user feedback  
- Smooth modal animations for editing  

## Folder Structure
expense-tracker/
├── backend/       → Contains Express server, API routes, and database connection
├── frontend/      → Single-page HTML app with JS interactions and CSS styling
├── database/      → SQL schema and sample data for MySQL setup
└── README.md      → Project documentation

## Challenges Overcome
- Integrating a dynamic charting library to visualize expenses was initially tricky, but careful data formatting solved it.  
- Ensuring responsive design across devices required adjusting CSS Grid and Flexbox layouts.  
- Managing asynchronous API calls for filtering and updating data efficiently was challenging, resolved using async/await patterns.  
- Implementing smooth modal animations without affecting performance involved optimizing DOM updates and event listeners.  
- Connecting the frontend to the backend securely with proper error handling improved overall app reliability.  

## How to Run
1. Import the database:  
   - Import `database/expense_tracker.sql` into MySQL.  
2. Configure environment variables:  
   - Open `backend/.env` and update database credentials.  
3. Navigate to the backend folder:  
   cd backend  
4. Install dependencies:  
   npm install  
5. Start the server:  
   node server.js  
6. Open the application in your browser:  
   http://localhost:3000

## Created By
**Roshan Mahankali**  
- GitHub Repo: [https://github.com/roshanmahankali/expense-tracker-web-app](https://github.com/roshanmahankali/expense-tracker-web-app)
