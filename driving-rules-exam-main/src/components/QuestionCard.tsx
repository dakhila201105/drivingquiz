import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, AlertCircle } from 'lucide-react';
import { Question } from '@/types/quiz';
import { useState } from 'react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
  onHint: () => void;
  hintUsed: boolean;
  showHint: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onHint,
  hintUsed,
  showHint,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [fillAnswer, setFillAnswer] = useState<string>('');

  const handleSubmit = () => {
    const answer = question.type === 'multiple-choice' ? selectedAnswer : fillAnswer;
    if (answer.trim()) {
      onAnswer(answer);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-500">
            {question.points} Points
          </Badge>
        </div>
        <CardTitle className="text-xl">{question.question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {question.type === 'multiple-choice' && question.options ? (
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 cursor-pointer"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="fill-answer">Your Answer</Label>
            <Input
              id="fill-answer"
              placeholder="Type your answer here..."
              value={fillAnswer}
              onChange={(e) => setFillAnswer(e.target.value)}
              className="text-lg"
            />
          </div>
        )}

        {showHint && (
          <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  Hint
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  {question.hint}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-4">
          <Button
            variant="outline"
            onClick={onHint}
            disabled={hintUsed}
            className="flex-1"
          >
            <Lightbulb className="h-4 w-4 mr-2" />
            {hintUsed ? 'Hint Used' : `Use Hint (-${question.hintPenalty} pts)`}
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={
              question.type === 'multiple-choice'
                ? !selectedAnswer
                : !fillAnswer.trim()
            }
            className="flex-1"
          >
            Submit Answer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}