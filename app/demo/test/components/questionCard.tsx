
"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import Image from "next/image";
import VolumeToggle from "./volumeToggle";

type QuestionCardProps = {
  question: string;
  options: string[];
  answer: number;
  current?: number;
  total?: number;
  onAnswer: (isCorrect: boolean) => void;
};

export default function QuestionCard({
  question,
  options,
  answer,
  current = 1,
  total = 1,
  onAnswer,
}: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showNextMessage, setShowNextMessage] = useState(false);

  useEffect(() => {
    if (submitted) {
      // show feedback for 2s then notify parent to move to next question
      const timer = setTimeout(() => {
        onAnswer(!!isCorrect);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [submitted, onAnswer, isCorrect]);

  // Reset local selection/state when a new question arrives
  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
    setIsCorrect(null);
    setShowNextMessage(false);
  }, [question]);

  const handleSubmit = () => {
    if (selected === null) return;
    const correct = selected === answer;
    setIsCorrect(correct);
    setSubmitted(true);
    setShowNextMessage(true);
  };

  const getOptionClass = (i: number) => {
    const isActive = selected === i;
    const isAnswer = i === answer;
    if (!submitted) {
      if (isActive) {
        return "border-green-500 bg-green-50";
      }
      return "border-[#4EC0E6]";
    } else {
      if (isActive && isCorrect) {
        return "border-green-500 bg-green-100";
      } else if (isActive && !isCorrect) {
        return "border-red-500 bg-red-100";
      } else if (isAnswer) {
        return "border-green-500 bg-green-100";
      }
      return "border-gray-300";
    }
  };

  return (
    <Card className="w-full space-y-6 shadow-md">
      <CardHeader className="bg-[#4EC0E6] text-white font-semibold flex flex-row items-center justify-between py-2 px-4 rounded-t-xl">
        <div className="flex flex-row items-center justify-center gap-3">
          <Image src="/kanaQuestion.svg" alt="question icon" width={90} height={90} />
          <span className="text-lg">Questions {current} of {total}</span>
        </div>
        <VolumeToggle size={30} color="white" />
      </CardHeader>
      <CardContent className="space-y-8">
        <h1 className="text-xl font-medium text-black text-center mb-2">{question}</h1>
        <ul className="w-full flex flex-col gap-4">
          {options.map((opt, i) => (
            <li
              key={i}
              onClick={() => !submitted && setSelected(i)}
              className={`w-full border-2 rounded-lg p-4 text-left cursor-pointer transition ${getOptionClass(i)}`}
            >
              <span className="font-medium">{String.fromCharCode(65 + i)}. {opt}</span>
            </li>
          ))}
        </ul>

        {!submitted && (
          <div className="w-full flex justify-center mt-4">
            <Button
              size="lg"
              variant="primary"
              disabled={selected === null}
              onClick={handleSubmit}
              className="w-64"
            >
              Submit Answer
            </Button>
          </div>
        )}
      </CardContent>
      <CardFooter className="w-full items-center justify-center flex-col gap-2 py-4">
        {submitted ? (
          <div className="flex flex-col items-center">
            <Image
              src={isCorrect ? "/hebat.svg" : "/cobaLagi.svg"}
              alt={isCorrect ? "Correct Answer" : "Wrong Answer"}
              width={100}
              height={100}
              className="md:w-[125px] md:h-[125px] lg:w-[150px] lg:h-[150px]"
            />
            <p className={`mt-2 font-semibold ${isCorrect ? "text-green-600" : "text-red-600"}`}>
              {isCorrect ? "Fantastic, that's correct!" : "Good try, keep learning!"}
            </p>
            {showNextMessage && (
              <p className="text-sm text-gray-600 text-center mt-1">Next question coming up...</p>
            )}
          </div>
        ) : null}
      </CardFooter>
    </Card>
  );
}
