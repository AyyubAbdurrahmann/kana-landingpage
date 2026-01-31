"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import CircleProgress from "./components/circleProgress";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/Card";

export default function QuizResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const correct = Number(searchParams.get("correct") || 0);
  const wrong = Number(searchParams.get("wrong") || 0);
  const total = Number(searchParams.get("total") || correct + wrong || 1);
  const subject = searchParams.get("subject") || "";

  const scorePercent = Math.round((correct / Math.max(total, 1)) * 100);
  const isPass = scorePercent >= 100;

  const handleRetry = () => {
    if (subject) {
      router.push(`/demo/test?subject=${subject}`);
    } else {
      router.push(`/demo`);
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-10 min-h-screen">
    <Card className="flex flex-col items-center justify-center bg-white rounded-3xl shadow-xl py-6 gap-3 md:gap-4 lg:gap-5 w-full  md:w-[80%] px-8 md:px-12 lg:px-16">
      <Image
        src={isPass ? "/hebat.svg" : "/cobaLagi.svg"}
        alt="Result"
        width={150}
        height={150}
        className="md:w-[180px] md:h-[180px] lg:w-[200px] lg:h-[200px]"
      />

      <h1 className={`text-xl sm:text-2xl lg:text-3xl font-bold text-green-500 -mt-6 md:-mt-8 lg:-mt-10 text-center px-2`}>
        {isPass ? "That's Awesome, you did great!" : "Never give up!"}
      </h1>

      <CircleProgress percent={scorePercent} />

      <div className="flex flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6 text-sm sm:text-base lg:text-lg w-full sm:w-auto">
        <div className="flex flex-col items-center justify-center bg-green-100 h-20 w-32 sm:h-24 sm:w-40 lg:h-25 lg:w-50 rounded-2xl border-green-500 border">
          <p className="text-xl sm:text-2xl lg:text-2xl font-medium text-green-500">{correct}</p>
          <p className="text-sm sm:text-lg lg:text-2xl font-medium text-green-500">Correct</p>
        </div>
        <div className="flex flex-col items-center justify-center bg-red-100 h-20 w-32 sm:h-24 sm:w-40 lg:h-25 lg:w-50 rounded-2xl border-red-500 border">
          <p className="text-xl sm:text-2xl lg:text-2xl font-medium text-red-500">{wrong}</p>
          <p className="text-sm sm:text-lg lg:text-2xl font-medium text-red-500">Incorrect</p>
        </div>
      </div>

      <div className="w-full px-2 items-center">
        <div className="bg-[#4EC0E6] flex items-center justify-center w-full py-3 rounded-2xl px-3">
          <p className="font-medium text-sm text-white text-center leading-relaxed">
            {isPass
              ? "Every question you answered made your brain stronger! Keep up the amazing learning journey!"
              : "Don't worry! Every great learner started with practice!"}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-4 w-80">
        {!isPass && (
          <Button 
            variant="primary" 
            onClick={handleRetry}
            className="w-full"
            size="lg"
          >
            Try Again
          </Button>
        )}
        <Button
          variant={isPass ? "primary" : "secondary"}
          className={`w-full ${!isPass ? "border-2 border-gray-300" : ""}`}
          onClick={() => router.push("/demo")}
          size="lg"
        >
          Finish for now
        </Button>
      </div>
    </Card>
    </div>
  );
}