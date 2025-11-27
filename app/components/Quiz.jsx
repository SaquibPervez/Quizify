"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { HiMiniTrophy } from "react-icons/hi2";
import Question from "./Question";
import Congratulations from "./Congratulations";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [currentindex, setCurrentid] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]); // initialize after fetch
  const [quizDone, setQuizDone] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    (async function fetchData() {
      try {
        const res = await fetch("https://opentdb.com/api.php?amount=10");
        const data = await res.json();
        const results = data.results || [];
        setQuestions(results);
        setSelectedAnswers(Array(results.length).fill(null)); // match fetched count
      } catch (error) {
        console.error("Fetch error", error);
      }
    })();
  }, []);

  const currentQuestion = questions[currentindex];
  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex justify-center items-center px-4">
        <p className="animate-spin h-12 w-12 border-4 border-blue-700 rounded-full border-t-transparent"></p>
      </div>
    );
  }

  const answers = [
    currentQuestion.correct_answer,
    ...currentQuestion.incorrect_answers,
  ].sort(() => Math.random() - 0.5);

  // compute final score only when all questions are answered
  const handleAnswer = (ans) => {
    if (selectedAnswers[currentindex] !== null) return; // prevent re-answering

    const copy = [...selectedAnswers];
    copy[currentindex] = ans;
    setSelectedAnswers(copy);

    const allAnswered = copy.every((a) => a !== null);
    if (allAnswered) {
      const computedScore = copy.reduce((acc, a, i) => {
        const correct = questions[i]?.correct_answer;
        return acc + (a === correct ? 1 : 0);
      }, 0);
      setScore(computedScore);
      setQuizDone(true);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers(Array(questions.length).fill(null));
    setCurrentid(0);
    setQuizDone(false);
    setScore(0);
  };

  if (quizDone) {
    return <Congratulations score={score} onRestart={handleRestart} />;
  }

  return (
    <section className="w-full px-4 sm:px-6 max-w-5xl mx-auto min-h-screen flex flex-col items-center justify-center">
      <header className="w-full py-3 sm:py-4">
        <div className="flex items-center justify-between w-full h-14 sm:h-16">
          <div className="flex items-center gap-2">
            <Image
              src="/resources/logo.png"
              alt="logo"
              width={40}
              height={40}
              className="object-cover w-10 h-10 sm:w-12 sm:h-12"
            />
            <span className="text-white font-normal text-base sm:text-xl">
              Quiz
            </span>
          </div>
          <div className="flex items-center gap-2 bg-primary px-2 py-1 rounded-2xl text-sm sm:text-base">
            <HiMiniTrophy className="text-yellow-500" />
            <span className="text-white font-normal">
              {currentindex + 1}/{questions.length} Points
            </span>
          </div>
        </div>
      </header>

      <div className="w-full">
        <main className="bg-[#343964] flex items-center justify-center rounded-3xl mt-6 sm:mt-8 px-3 sm:px-6 overflow-hidden">
          <section className="max-w-4xl py-5 sm:py-14">
            <ul className="flex gap-2 sm:gap-4 overflow-x-auto py-2 items-center justify-start sm:justify-center">
              {questions.map((_, idx) => {
                const isAnswered = selectedAnswers[idx] !== null;
                return (
                  <li
                    key={idx}
                    onClick={() => setCurrentid(idx)}
                    className={`shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer font-semibold text-center leading-none select-none
                    ${
                      currentindex === idx
                        ? "bg-primary text-white"
                        : isAnswered
                        ? "bg-primary text-white"
                        : "bg-secondary text-primary"
                    }
                  `}
                  >
                    <span className="w-full">{idx + 1}</span>
                  </li>
                );
              })}
            </ul>

            <Question
              currentQuestion={currentQuestion}
              answers={answers}
              selectedAnswer={selectedAnswers[currentindex]}
              handleAnswer={handleAnswer}
            />
          </section>
        </main>
      </div>
    </section>
  );
}
