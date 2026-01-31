"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import Progres from "./components/progresBar";
import QuestionCard from "./components/questionCard";
import { demoQuestions } from "./data/demoQuestion";

export default function Subject() {
  const searchParams = useSearchParams();
  const [current, setCurrent] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const router = useRouter();
  const subject = searchParams.get("subject") as keyof typeof demoQuestions | null;

  if (!subject || !demoQuestions[subject]) {
    return <div className="py-20 text-center">Mata pelajaran tidak tersedia.</div>;
  }

  const questions = demoQuestions[subject];

  const handleAnswer = (isCorrect: boolean) => {
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;
    const newWrong = isCorrect ? wrongCount : wrongCount + 1;

    // update counts
    setCorrectCount(newCorrect);
    setWrongCount(newWrong);

    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
    } else {
      // redirect to result page with counts and subject
      const params = new URLSearchParams({
        correct: String(newCorrect),
        wrong: String(newWrong),
        total: String(questions.length),
        subject: subject || "",
      });
      router.push(`/demo/test/result?${params.toString()}`);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 py-10  md:py-20 md:px-24 px-4 w-full">
      <Progres current={current + 1} total={questions.length} />

      <QuestionCard
        question={questions[current].question}
        options={questions[current].options}
        answer={questions[current].answer}
        current={current + 1}
        total={questions.length}
        onAnswer={(isCorrect: boolean) => handleAnswer(isCorrect)}
      />
    </div>
  );
}
