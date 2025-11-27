📌 **MCQ Quiz Web Application – MERN Stack**
============================================

A fully functional **MCQ Quiz Web Application** built using the **MERN Stack (MongoDB, Express, React, Node.js)** featuring a countdown timer, automatic submission, score calculation, and review with explanations.

🚀 **Features**
---------------

FeatureDescriptionMCQ QuizMinimum 5 questions fetched from MongoDBTimer10-minute countdown, auto submits on time endResult PageDisplays score & per-question statusReviewShows user answer, correct answer & explanationFully DynamicAll questions & answers stored in MongoDBResponsive UIClean and easy-to-use interface

🛠️ **Tech Stack**
------------------

ComponentTechnologyFrontendReact + ViteBackendNode.js + ExpressDatabaseMongoDBCommunicationREST API + AxiosStylingCSS

📂 **Folder Structure**
-----------------------

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   mcq-quiz-app/   ├── backend/   │   ├── models/   │   ├── routes/   │   ├── controllers/   │   ├── config/   │   ├── seed.js   │   └── index.js   │   └── frontend/       ├── src/       │   ├── pages/       │   ├── components/       │   ├── hooks/       │   ├── utils/       │   └── styles/   `

⚙️ **Backend Setup**
--------------------

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd backend  npm install   `

### 🔹 Add .env file

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   MONGO_URI=mongodb://127.0.0.1:27017/mcq_quiz  PORT=5000   `

### 🔹 Seed sample questions

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   node seed.js   `

### 🔹 Start server

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   npm run dev   # or node index.js   `

Backend will run at:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   http://localhost:5000   `

💻 **Frontend Setup**
---------------------

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd frontend  npm install  npm run dev   `

Frontend will run at:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   http://localhost:5173   `

🔗 **API Endpoint**
-------------------

MethodEndpointDescriptionGET/api/questionsFetch all quiz questions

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
        

📸 **Demo Screenshots**
-----------------------

(📌 Add here after your final demo recording / screenshots)

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   - Quiz Page UI  - Timer  - Result Page with review   `

🛡️ **Learning Outcomes**
-------------------------

✔ REST API development✔ CRUD with MongoDB✔ State management & component structuring in React✔ React Router navigation✔ Timer using custom hook✔ Full-stack deployment workflow

📌 **Future Enhancements (Optional)**
-------------------------------------

🔹 User authentication & login🔹 Multiple quiz categories🔹 Leaderboard🔹 Admin dashboard for adding questions

✨ **Author**
------------

**Vimal Anand**Full-Stack Developer (MERN)
