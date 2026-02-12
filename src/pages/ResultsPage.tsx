import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Star, Home, ArrowRight, Award } from 'lucide-react';
import { getCategoryName, getLevelName } from '@/data/quizData';
import { useEffect } from 'react';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    userId,
    levelPoints,
    totalPoints,
    category,
    level,
    allComplete,
  } = location.state || {};

  useEffect(() => {
    if (!userId) {
      navigate('/');
    }
  }, [userId, navigate]);

  const maxPoints = 5 * (level <= 1 ? 10 : level <= 2 ? 15 : level <= 3 ? 20 : level <= 4 ? 25 : 30);
  const percentage = (levelPoints / maxPoints) * 100;

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600', message: 'Outstanding!' };
    if (percentage >= 80) return { grade: 'A', color: 'text-green-500', message: 'Excellent!' };
    if (percentage >= 70) return { grade: 'B', color: 'text-blue-600', message: 'Good Job!' };
    if (percentage >= 60) return { grade: 'C', color: 'text-yellow-600', message: 'Keep Practicing!' };
    return { grade: 'D', color: 'text-red-600', message: 'Need Improvement' };
  };

  const gradeInfo = getGrade();

  const handleContinue = () => {
    navigate('/quiz', { state: { userId } });
  };

  const handleHome = () => {
    navigate('/');
  };

  if (!userId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Celebration Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-full animate-bounce">
              {allComplete ? (
                <Award className="h-16 w-16 text-white" />
              ) : (
                <Trophy className="h-16 w-16 text-white" />
              )}
            </div>
          </div>
          <h1 className="text-4xl font-bold">
            {allComplete ? 'Quiz Complete!' : 'Level Complete!'}
          </h1>
          <p className="text-lg text-muted-foreground">
            {getCategoryName(category)} - {getLevelName(level)}
          </p>
        </div>

        {/* Results Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Your Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Grade */}
            <div className="text-center space-y-2">
              <div className={`text-6xl font-bold ${gradeInfo.color}`}>
                {gradeInfo.grade}
              </div>
              <p className="text-xl text-muted-foreground">{gradeInfo.message}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-4 text-center">
                <Star className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{levelPoints}</p>
                <p className="text-sm text-muted-foreground">Points Earned</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950 rounded-lg p-4 text-center">
                <Trophy className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{totalPoints}</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Score</span>
                <span className="font-medium">
                  {levelPoints} / {maxPoints} ({percentage.toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-3 transition-all"
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>

            {allComplete && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border border-green-200 dark:border-green-800 rounded-lg p-4 text-center">
                <p className="text-lg font-semibold text-green-700 dark:text-green-300">
                  🎉 Congratulations! 🎉
                </p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                  You've completed all 15 levels and mastered Indian driving rules!
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleHome} className="flex-1">
            <Home className="h-4 w-4 mr-2" />
            Home
          </Button>
          {!allComplete && (
            <Button onClick={handleContinue} className="flex-1">
              Next Level
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}