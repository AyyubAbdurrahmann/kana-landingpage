"use client";

import Button from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { useRouter } from "next/navigation";
import { BookOpen, Microscope, Globe, Calculator, Cpu, Landmark } from "lucide-react";

export default function Demo() {
  const router = useRouter();

  const subjects = [
    { id: 1, name: "Sains", slug: "sains", Icon: Microscope },
    { id: 2, name: "Sejarah", slug: "sejarah", Icon: Globe },
    { id: 3, name: "Matematika", slug: "matematika", Icon: Calculator },
    { id: 4, name: "Komputer", slug: "komputer", Icon: Cpu },
    { id: 5, name: "Hukum", slug: "hukum", Icon: Landmark },
  ];

  const handleSelect = (subject: string) => {
    router.push(`/demo/test?subject=${subject}`);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10 min-h-screen bg-[#F7FBFF]">
      <Card className="w-full max-w-2xl rounded-3xl shadow-lg p-6 md:p-8 bg-white">
        <CardHeader className="flex flex-col items-center gap-2 mb-10 border-b py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-[#4EC0E6]" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Pilih Mata Pelajaran</h1>
          </div>
          <p className="text-gray-600 text-center text-sm md:text-base">Latih kemampuanmu dengan kuis interaktif</p>
        </CardHeader>

        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {subjects.map((subject) => {
            const Icon = subject.Icon;
            return (
              <button
                key={subject.id}
                onClick={() => handleSelect(subject.slug)}
                className="group flex items-center gap-4 p-6 rounded-xl border-2 border-blue-100 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 hover:shadow-md"
              >
                <Icon className="w-10 h-10 md:w-12 md:h-12 text-[#4EC0E6] flex-shrink-0" />
                <div className="text-left">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">{subject.name}</h3>
                  <p className="text-sm text-gray-600">Mulai Quiz</p>
                </div>
              </button>
            );
          })}
        </CardContent>

        <CardFooter className="mt-10 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-gray-600">
            Setiap pertanyaan membantu mengasah kemampuanmu. Semangat belajar!
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
