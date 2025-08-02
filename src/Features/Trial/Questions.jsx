import React, { useState } from "react";
import { useSelector } from "react-redux";
import { getFilesState } from "../../Redux/Reducers/getFilesReducer";
import style from "./question.module.css";

const Questions = () => {
  const { questions } = useSelector(getFilesState);
  const allQuestions = questions[0] || [];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleChange = (questionIndex, optionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionKey,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newScore = 0;

    allQuestions.forEach((item, index) => {
      if (answers[index] === item.answer) {
        newScore++;
      }
    });

    setScore(newScore);
  };

  return (
    <div className={style.container}>
      <form onSubmit={handleSubmit} className={style.form}>
        {allQuestions.map((item, index) => (
          <div key={index} className={style.questionCard}>
            <p className={style.questionText}>{item.question}</p>
            <div className={style.options}>
              {item.options &&
                Object.entries(item.options).map(([key, value]) => (
                  <label key={key} className={style.optionLabel}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={key}
                      checked={answers[index] === key}
                      onChange={() => handleChange(index, key)}
                      className={style.optionInput}
                    />
                    <span className={style.optionText}>{value}</span>
                  </label>
                ))}
            </div>
          </div>
        ))}

        <button type="submit" className={style.submitBtn}>
          Submit
        </button>
      </form>

      {score !== null && (
        <div className={style.resultBox}>
          <h3 className={style.scoreText}>
            Your Score: {score} / {allQuestions.length}
          </h3>
          <h4 className={style.answerHeading}>Correct Answers:</h4>
          <ul className={style.answerList}>
            {allQuestions.map((q, i) => (
              <li key={i} className={style.answerItem}>
                <strong>Q:</strong> {q.question} <br />✅{" "}
                <strong>Correct:</strong> {q.options[q.answer]}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Questions;
