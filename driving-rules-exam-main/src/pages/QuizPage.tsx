import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import QuestionCard from '@/components/QuestionCard';
import ProgressBar from '@/components/ProgressBar';
import { storageUtils } from '@/lib/storage';
import { getQuestionsByCategory } from '@/data/quizData';
import { User, Question, QuizProgress } from '@/types/quiz';

export default function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.state?.userId;

  const [user, setUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [progress, setProgress] = useState<QuizProgress>({
    currentQuestionIndex: 0,
    answers: {},
    hintsUsed: [],
    levelPoints: 0,
  });
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (!userId) {
      navigate('/');
      return;
    }

    const loadedUser = storageUtils.getUserById(userId);
    if (!loadedUser) {
      navigate('/');
      return;
    }

    setUser(loadedUser);

    // Load questions for current level
    const levelQuestions = getQuestionsByCategory(
      loadedUser.currentCategory,
      loadedUser.currentLevel
    );
    setQuestions(levelQuestions);

    // Load or initialize progress
    const savedProgress = storageUtils.getProgress(userId);
    if (savedProgress) {
      setProgress(savedProgress);
    }
  }, [userId, navigate]);

  const currentQuestion = questions[progress.currentQuestionIndex];
  const isHintUsed = currentQuestion
    ? progress.hintsUsed.includes(currentQuestion.id)
    : false;

  const handleHint = () => {
    if (!currentQuestion || isHintUsed) return;

    setShowHint(true);
    setProgress((prev) => ({
      ...prev,
      hintsUsed: [...prev.hintsUsed, currentQuestion.id],
      levelPoints: prev.levelPoints - currentQuestion.hintPenalty,
    }));
  };

  const handleAnswer = (answer: string) => {
    if (!currentQuestion || !user) return;

    const isCorrect =
      answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim();

    let pointsEarned = 0;
    if (isCorrect) {
      pointsEarned = isHintUsed
        ? currentQuestion.points - currentQuestion.hintPenalty
        : currentQuestion.points;
    }

    const newProgress = {
      ...progress,
      answers: {
        ...progress.answers,
        [currentQuestion.id]: answer,
      },
      levelPoints: progress.levelPoints + pointsEarned,
      currentQuestionIndex: progress.currentQuestionIndex + 1,
    };

    setProgress(newProgress);
    setShowHint(false);

    // Save progress
    storageUtils.saveProgress(userId, newProgress);

    // Check if level is complete
    if (newProgress.currentQuestionIndex >= questions.length) {
      completeLevel(newProgress.levelPoints);
    }
  };

  const completeLevel = (levelPoints: number) => {
    if (!user) return;

    const levelKey = `${user.currentCategory}-${user.currentLevel}`;
    const updatedUser = {
      ...user,
      totalPoints: user.totalPoints + levelPoints,
      completedLevels: [...user.completedLevels, levelKey],
    };

    // Determine next level
    if (user.currentLevel < 5) {
      updatedUser.currentLevel = user.currentLevel + 1;
    } else {
      // Move to next category
      if (user.currentCategory === 'rules') {
        updatedUser.currentCategory = 'symbols';
        updatedUser.currentLevel = 1;
      } else if (user.currentCategory === 'symbols') {
        updatedUser.currentCategory = 'emergency';
        updatedUser.currentLevel = 1;
      }
      // If all levels complete, stay at emergency-5
    }

    storageUtils.saveUser(updatedUser);
    storageUtils.clearProgress(userId);

    navigate('/results', {
      state: {
        userId,
        levelPoints,
        totalPoints: updatedUser.totalPoints,
        category: user.currentCategory,
        level: user.currentLevel,
        allComplete: updatedUser.completedLevels.length === 15,
      },
    });
  };

  if (!user || !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <p className="text-sm text-muted-foreground">User: {user.username}</p>
          </div>

          {/* Progress Bar */}
          <ProgressBar
            category={user.currentCategory}
            level={user.currentLevel}
            currentQuestion={progress.currentQuestionIndex + 1}
            totalQuestions={questions.length}
            points={progress.levelPoints}
          />

          {/* Question Card */}
          <QuestionCard
            question={currentQuestion}
            questionNumber={progress.currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onHint={handleHint}
            hintUsed={isHintUsed}
            showHint={showHint}
          />
        </div>
      </div>
    </div>
  );
}