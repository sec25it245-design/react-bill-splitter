1. Tip & Bill Splitter

A full-stack web application built using React, Node.js, Express.js, and MongoDB.

2. Live Demo

Website: https://react-bill-splitter-4bpt.vercel.app/

3.Features

- Bill amount calculation
- Tip percentage selection
- Custom tip calculation
- Split bill among multiple people
- Calculate individual payment
- Save bill details
- View bill history
- Delete saved bills
- Reset calculator

4.Technologies Used

Frontend: React.js, Vite, HTML, CSS, JavaScript

Backend: Node.js, Express.js

Database: MongoDB Atlas

Deployment: Vercel and Render


5. Project Structure

react-project/
├── backend/
│   ├── server.js
│   └── package.json
├── bill-splitter/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── History.jsx
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md

6. Installation

Clone Repository

git clone https://github.com/sec25it245-design/react-bill-splitter.git

Backend Setup

cd backend
npm install
npm start

Configure your MongoDB connection using a private ".env" file.

Frontend Setup

cd bill-splitter
npm install
npm run dev

7. API Endpoints

Method| Endpoint| Description
POST| "/api/bills"| Save bill
GET| "/api/bills"| View history
DELETE| "/api/bills/:id"| Delete bill

8.Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

9. Developer

Vijay Babu M

B.Tech – Information Technology

---

⭐ Thank you for visiting my project!
