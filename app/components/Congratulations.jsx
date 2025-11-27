import React from 'react';
import Image from 'next/image';

export default function Congratulations({
score,
onRestart
}) {
  return (
    <section className="min-h-screen flex justify-center items-center px-4">
      <div className="bg-secondary text-white p-10 rounded-2xl max-w-md w-full flex flex-col items-center">
        
        <Image
          src="/resources/congrats.svg"
          alt="congrats"
          width={400}
          height={400}
          className="object-contain mb-8"
        />

        <p className="text-3xl font-semibold text-center">
          Congrats! You completed the quiz
        </p>

        <span className="text-xl my-6">
          You answered <span className="font-bold">{score}/10</span> correctly
        </span>

        <button
          onClick={() => {
            onRestart();
          }}
          className="px-6 py-4 bg-primary w-full text-white rounded-xl text-xl mt-4 hover:opacity-90 transition cursor-pointer"
        >
          Play Again
        </button>
      </div>
    </section>
  );
}
