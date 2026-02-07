import React, { useState, useEffect } from "react";

/* ---------- SUBJECT WISE QUESTIONS ---------- */
const questionBank = {
  "Computer Science": [
    {
      q: "What is the main objective of EduQuest?",
      options: [
        "Entertainment",
        "Active learning",
        "Attendance tracking",
        "Canteen management",
      ],
      answer: 1,
    },
    {
      q: "Which one is an input device?",
      options: ["Monitor", "Keyboard", "Printer", "Speaker"],
      answer: 1,
    },
  ],
  "Operating Systems": [
    {
      q: "What is a process?",
      options: [
        "Running program",
        "Text file",
        "Keyboard input",
        "Mouse click",
      ],
      answer: 0,
    },
    {
      q: "Which OS is open source?",
      options: ["Windows", "Linux", "macOS", "DOS"],
      answer: 1,
    },
  ],
  DBMS: [
    {
      q: "What does DBMS stand for?",
      options: [
        "Data Backup System",
        "Database Management System",
        "Digital Memory Storage",
        "Data Mining Software",
      ],
      answer: 1,
    },
    {
      q: "Which is a relational database?",
      options: ["MongoDB", "MySQL", "Redis", "Neo4j"],
      answer: 1,
    },
  ],
};

export default function App() {
  const [usn, setUsn] = useState("");
  const [screen, setScreen] = useState("login");
  // login | subject | quiz | progress | certificate

  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);

  /* ---------- TIMER ---------- */
  useEffect(() => {
    if (screen !== "quiz") return;

    if (timeLeft === 0) {
      next();
      return;
    }

    const t = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(t);
  }, [timeLeft, screen]);

  /* ---------- LOGIN ---------- */
  const startLogin = () => {
    if (/^[A-Z]{2}[0-9]{4}$/.test(usn)) {
      setScreen("subject");
    } else {
      alert("Invalid USN format (Example: CS0563)");
    }
  };

  /* ---------- START QUIZ ---------- */
  const startQuiz = () => {
    setQuestions(questionBank[subject]);
    setQIndex(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(10);
    setScreen("quiz");
  };

  /* ---------- NEXT ---------- */
  const next = () => {
    if (selected === questions[qIndex].answer) {
      setScore(score + 1);
    }

    if (qIndex === questions.length - 1) {
      setScreen("progress");
    } else {
      setQIndex(qIndex + 1);
      setSelected(null);
      setTimeLeft(10);
    }
  };

  const level =
    score === questions.length
      ? "Advanced"
      : score >= questions.length / 2
      ? "Intermediate"
      : "Beginner";

  /* ---------- LOGIN SCREEN ---------- */
  if (screen === "login") {
    return (
      <div className="app-container">
        <div className="card login-card">
          <h1 className="title">EduQuest</h1>
          <p className="subtitle">
            Smart Learning • Quick Assessment • Instant Feedback
          </p>

          <input
            className="input"
            placeholder="Enter USN (CS0563)"
            value={usn}
            onChange={(e) => setUsn(e.target.value.toUpperCase())}
          />

          <button className="btn" onClick={startLogin}>
            Enter Dashboard →
          </button>
        </div>
      </div>
    );
  }

  /* ---------- SUBJECT SCREEN ---------- */
  if (screen === "subject") {
    return (
      <div className="app-container">
        <div className="card">
          <h2>Select Subject</h2>

          {Object.keys(questionBank).map((sub) => (
            <div
              key={sub}
              className={`option ${subject === sub ? "active" : ""}`}
              onClick={() => setSubject(sub)}
            >
              <span className="dot" />
              {sub}
            </div>
          ))}

          <button className="btn" disabled={!subject} onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  /* ---------- QUIZ ---------- */
  if (screen === "quiz") {
    const q = questions[qIndex];
    return (
      <div className="app-container">
        <div className="card">
          <div className="top">
            <span>
              Question {qIndex + 1}/{questions.length}
            </span>
            <span className="timer">⏱ {timeLeft}s</span>
          </div>

          <h3>{q.q}</h3>

          {q.options.map((op, i) => (
            <div
              key={i}
              className={`option ${selected === i ? "active" : ""}`}
              onClick={() => setSelected(i)}
            >
              <span className="dot" />
              {op}
            </div>
          ))}

          <button className="btn" disabled={selected === null} onClick={next}>
            {qIndex === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- PROGRESS CARD ---------- */
  if (screen === "progress") {
    const percent = Math.round((score / questions.length) * 100);

    return (
      <div className="app-container">
        <div className="card">
          <h2>Quiz Summary</h2>
          <p>
            <b>USN:</b> {usn}
          </p>
          <p>
            <b>Subject:</b> {subject}
          </p>
          <p>
            <b>Total Questions:</b> {questions.length}
          </p>
          <p>
            <b>Correct Answers:</b> {score}
          </p>
          <p>
            <b>Percentage:</b> {percent}%
          </p>
          <p>
            <b>Level:</b> {level}
          </p>

          <button className="btn" onClick={() => setScreen("certificate")}>
            Generate Certificate
          </button>
        </div>
      </div>
    );
  }

  /* ---------- CERTIFICATE (REAL TYPE) ---------- */
  return (
    <div className="app-container">
      <div className="certificate">
        <h1 className="cert-title">Certificate of Completion</h1>

        <p className="cert-text">This is to certify that</p>

        <h2 className="cert-name">{usn}</h2>

        <p className="cert-text">
          has successfully completed the
          <strong> {subject} Online Quiz</strong>
        </p>

        <div className="cert-box">
          <p>
            <strong>Score:</strong> {score}/{questions.length}
          </p>
          <p>
            <strong>Level Achieved:</strong> {level}
          </p>
        </div>

        <p className="cert-footer">Issued by EduQuest Learning Platform</p>

        <button className="btn" onClick={() => window.print()}>
          Download Certificate
        </button>
      </div>
    </div>
  );
}
