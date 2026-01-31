import { Card } from "@/components/ui/Card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Brain } from "lucide-react";

type ProgresProps = {
  current: number;
  total: number;
};

export default function Progres({ current, total }: ProgresProps) {
  const percent = Math.round((current / total) * 100);

  return (
    <Card className="w-full py-8 px-5 shadow-md">
      <Field className="w-full">
        <FieldLabel htmlFor="progress">
          <div className="flex flex-row items-center gap-3">
            <Brain className="w-8 h-8 text-[#4EC0E6]" />
            <span className="text-xl">Progress</span>
          </div>

          <span className="ml-auto text-xl">{percent}%</span>
        </FieldLabel>

        <Progress id="progress" value={percent} />
      </Field>
    </Card>
  );
}
