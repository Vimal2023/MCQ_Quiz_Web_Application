require('dotenv').config();
const mongoose = require("mongoose");
const Question = require("./models/Question");

const uri = process.env.MONGO_URI;

mongoose.connect(uri)
  .then(() => {
    console.log("DB Connected. Seeding Questions...");

    const questions = [
      {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        correctAnswer: 0,
        explanation: "Delhi is the official capital of India."
      },
      {
        question: "Which language is used in React?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correctAnswer: 2,
        explanation: "React is a JavaScript library."
      },
      {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1,
        explanation: "2 + 2 = 4."
      },
      {
        question: "Which company developed React?",
        options: ["Google", "Meta", "Amazon", "Microsoft"],
        correctAnswer: 1,
        explanation: "React was created by Meta (Facebook)."
      },
      {
        question: "Node.js runs on:",
        options: ["Browser", "Server-side", "Mobile", "Cloud only"],
        correctAnswer: 1,
        explanation: "Node.js is a server-side JavaScript runtime."
      }
    ];

    return Question.insertMany(questions);
  })
  .then(() => {
    console.log("Questions Added Successfully!");
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("Error seeding DB:", err);
  });
