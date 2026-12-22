
💰 Tip & Bill Splitter

A full-stack web application built using React, Node.js, Express.js, and MongoDB to calculate bills, manage tips, and split payments among multiple people.

🌐 Live Demo

🔗 Website: https://react-bill-splitter-4bpt.vercel.app/

✨ Features

- Bill amount calculation
- Tip percentage selection
- Custom tip calculation
- Split bill among multiple people
- Calculate individual payment
- Save bill details
- View bill history
- Delete saved bills
- Reset calculator

🛠️ Technologies Used

- Frontend: React.js, Vite, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Deployment: Vercel and Render

📂 Project Structure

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

⚙️ Installation

1. Clone Repository

git clone https://github.com/sec25it245-design/react-bill-splitter.git

2. Backend Setup

cd backend
npm install
npm start

Configure your MongoDB connection using a private ".env" file.

3. Frontend Setup

cd bill-splitter
npm install
npm run dev

🔗 API Endpoints

Method| Endpoint| Description
POST| "/api/bills"| Save bill
GET| "/api/bills"| View history
DELETE| "/api/bills/:id"| Delete bill

🚀 Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

👨‍💻 Developer

Vijay Babu M

B.Tech – Information Technology

🌍 Project Link

🔗 https://react-bill-splitter-4bpt.vercel.app/

---

⭐ Thank you for visiting my project!
