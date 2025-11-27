"use client";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { FaCircleXmark } from "react-icons/fa6";

export default function Question({ currentQuestion, answers, selectedAnswer, handleAnswer }) {
  return (
    <>
      <p className="text-primary mt-4 sm:mt-8 text-center text-base sm:text-2xl w-full max-w-2xl mx-auto px-2 whitespace-normal wrap-break-word">
        {currentQuestion.question}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 mt-4 sm:mt-10 w-full">
        {answers.map((ans, idx) => {
          const isCorrect = ans === currentQuestion.correct_answer;

          let bg = "bg-secondary text-primary";
          let icon = null;

          if (selectedAnswer) {
            if (isCorrect) {
              bg = "bg-primary text-white";
              icon = <IoIosCheckmarkCircle className="text-green-500 text-xl ml-3" />;
            } else {
              bg = "bg-secondary text-white";
              icon = <FaCircleXmark className="text-red-500 text-lg ml-3" />;
            }
          }

          return (
            <div
              key={idx}
              onClick={() => handleAnswer(ans)}
              className={`${bg} not-last:min-h-14 py-3 sm:py-4 rounded-xl cursor-pointer flex items-center justify-between gap-2 text-sm sm:text-md px-3 sm:px-4 whitespace-normal wrap-break-word`}
            >
              <span className="flex-1 text-left">{ans}</span>
              {icon}
            </div>
          );
        })}
      </div>
    </>
  );
}
