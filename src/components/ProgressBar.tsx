import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, Target } from 'lucide-react';
import { getCategoryName, getLevelName } from '@/data/quizData';

interface ProgressBarProps {
  category: string;
  level: number;
  currentQuestion: number;
  totalQuestions: number;
  points: number;
}

export default function ProgressBar({
  category,
  level,
  currentQuestion,
  totalQuestions,
  points,
}: ProgressBarProps) {
  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="w-full space-y-4 bg-card border rounded-lg p-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-blue-500" />
          <div>
            <p className="text-sm font-medium">{getCategoryName(category)}</p>
            <p className="text-xs text-muted-foreground">{getLevelName(level)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-500" />
          <Badge variant="secondary" className="text-base">
            {points} pts
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            Question {currentQuestion} of {totalQuestions}
          </span>
          <span>{progress.toFixed(0)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  );
}