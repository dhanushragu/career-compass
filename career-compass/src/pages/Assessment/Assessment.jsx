import { useState } from "react";
import "./Assessment.css";

const questions = [
  {
    id: 1,
    question: "Which activity do you enjoy the most?",
    options: [
      "Building websites or applications",
      "Working with numbers and data",
      "Designing interfaces and graphics",
      "Managing cloud systems and infrastructure"
    ]
  },
  {
    id: 2,
    question: "Which skill describes you best?",
    options: [
      "Problem solving",
      "Analytical thinking",
      "Creativity",
      "System management"
    ]
  },
  {
    id: 3,
    question: "Which type of work interests you?",
    options: [
      "Software development",
      "Data analysis",
      "UI / UX design",
      "Cloud engineering"
    ]
  },
  {
    id: 4,
    question: "Which subject do you prefer?",
    options: [
      "Programming",
      "Mathematics",
      "Design",
      "Computer networks"
    ]
  },
  {
    id: 5,
    question: "How do you prefer solving problems?",
    options: [
      "Writing code",
      "Analyzing information",
      "Creating visual solutions",
      "Managing technical systems"
    ]
  }
];


const calculateRecommendation = (answers) => {

  const scores = {
    "Full Stack Developer": 0,
    "Data Analyst": 0,
    "UI / UX Designer": 0,
    "Cloud Engineer": 0
  };


  Object.values(answers).forEach((answer) => {

    if (
      answer === "Building websites or applications" ||
      answer === "Problem solving" ||
      answer === "Software development" ||
      answer === "Programming" ||
      answer === "Writing code"
    ) {
      scores["Full Stack Developer"]++;
    }


    if (
      answer === "Working with numbers and data" ||
      answer === "Analytical thinking" ||
      answer === "Data analysis" ||
      answer === "Mathematics" ||
      answer === "Analyzing information"
    ) {
      scores["Data Analyst"]++;
    }


    if (
      answer === "Designing interfaces and graphics" ||
      answer === "Creativity" ||
      answer === "UI / UX design" ||
      answer === "Design" ||
      answer === "Creating visual solutions"
    ) {
      scores["UI / UX Designer"]++;
    }


    if (
      answer === "Managing cloud systems and infrastructure" ||
      answer === "System management" ||
      answer === "Cloud engineering" ||
      answer === "Computer networks" ||
      answer === "Managing technical systems"
    ) {
      scores["Cloud Engineer"]++;
    }

  });


  return Object.keys(scores).reduce((best, career) =>
    scores[career] > scores[best] ? career : best
  );
};


const Assessment = () => {

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState({});

  const [saving, setSaving] = useState(false);


  const handleAnswer = (answer) => {

    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: answer
    });

  };


  const nextQuestion = async () => {

    if (!answers[questions[currentQuestion].id]) {

      alert("Please select an answer before continuing.");

      return;
    }


    if (currentQuestion < questions.length - 1) {

      setCurrentQuestion(currentQuestion + 1);

      return;
    }


    const token = localStorage.getItem("token");


    if (!token) {

      alert("Please login before completing the assessment.");

      window.location.href = "/login";

      return;
    }


    const recommendedCareer = calculateRecommendation(answers);


    setSaving(true);


    try {

      const response = await fetch(
        "http://localhost:5000/api/assessment/save",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify({
            answers,
            recommendedCareer
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.message || "Failed to save assessment"
        );

      }


      localStorage.setItem(
        "assessmentAnswers",
        JSON.stringify(answers)
      );


      localStorage.setItem(
        "recommendedCareer",
        recommendedCareer
      );


      window.location.href = "/recommendation";


    } catch (error) {

      console.error(error);

      alert(
        error.message ||
        "Something went wrong while saving the assessment."
      );

    } finally {

      setSaving(false);

    }

  };


  const previousQuestion = () => {

    if (currentQuestion > 0) {

      setCurrentQuestion(currentQuestion - 1);

    }

  };


  const question = questions[currentQuestion];


  return (

    <main className="section assessment-page">

      <div className="container assessment-container">


        <div className="assessment-header">

          <span className="page-badge">
            Career Assessment
          </span>

          <h1>
            Discover Your Career Path
          </h1>

          <p>
            Answer a few questions about your interests,
            skills and preferences.
          </p>

        </div>


        <div className="progress-container">

          <div className="progress-info">

            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span>
              {Math.round(
                ((currentQuestion + 1) / questions.length) * 100
              )}%
            </span>

          </div>


          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`
              }}
            />

          </div>

        </div>


        <div className="question-card">

          <h2>
            {question.question}
          </h2>


          <div className="assessment-options">

            {question.options.map((option, index) => (

              <button
                key={index}
                className={
                  answers[question.id] === option
                    ? "assessment-option selected"
                    : "assessment-option"
                }
                onClick={() => handleAnswer(option)}
              >

                <span className="option-number">
                  {String.fromCharCode(65 + index)}
                </span>

                <span>
                  {option}
                </span>

              </button>

            ))}

          </div>


          <div className="assessment-actions">

            <button
              className="previous-btn"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </button>


            <button
              className="next-btn"
              onClick={nextQuestion}
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : currentQuestion === questions.length - 1
                ? "Finish Assessment"
                : "Next Question"}
            </button>

          </div>

        </div>

      </div>

    </main>

  );

};


export default Assessment;