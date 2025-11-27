📌 **MCQ Quiz Web Application – MERN Stack**
============================================

A fully functional **MCQ Quiz Web Application** built using the **MERN Stack (MongoDB, Express, React, Node.js)** featuring a countdown timer, automatic submission, score calculation, and review with explanations.

🚀 **Features**
---------------

FeatureDescriptionMCQ QuizMinimum 5 questions fetched from MongoDBTimer10-minute countdown, auto submits on time endResult PageDisplays score & per-question statusReviewShows user answer, correct answer & explanationFully DynamicAll questions & answers stored in MongoDBResponsive UIClean and easy-to-use interface

---
## 🛠 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB |
| API Communication | REST API + Axios |
| Styling | CSS |

---


⚙️ **Backend Setup**
--------------------
`   cd backend  npm install   `

### 🔹 Add .env file
`   MONGO_URI=mongodb://127.0.0.1:27017/mcq_quiz  PORT=5000   `

### 🔹 Seed sample questions
`   node seed.js   `

### 🔹 Start server
`   npm run dev   # or node index.js   `

Backend will run at:
`   http://localhost:5000   `

💻 **Frontend Setup**
---------------------
`   cd frontend  npm install  npm run dev   `

Frontend will run at:
`   http://localhost:5173   `

🔗 **API Endpoint**
-------------------

Method Endpoint Description 
GET /api/questions Fetch all quiz questions

🧪 **How to Use**
-----------------

1.  Start frontend + backend
    
2.  Click **Start Quiz**
    
3.  Answer questions within 10 minutes
    
4.  Timer ends → auto submit
    
5.  **Result page shows:**
    
    *   Score
        
    *   Your answer
        
    *   Correct answer
        
    *   Correct / Wrong status
        
    *   Explanation

🛡️ **Learning Outcomes**
-------------------------

✔ REST API development
✔ CRUD with MongoDB
✔ State management & component structuring in React
✔ React Router navigation
✔ Timer using custom hook
✔ Full-stack deployment workflow

📌 **Future Enhancements (Optional)**
-------------------------------------

🔹 User authentication & login
🔹Multiple quiz categories
🔹 Leaderboard
🔹 Admin dashboard for adding questions

✨ **Author**
------------

**Vimal Anand**Full-Stack Developer (MERN)
