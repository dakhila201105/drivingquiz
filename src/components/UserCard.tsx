import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Trophy, Target } from 'lucide-react';
import { User } from '@/types/quiz';
import { getCategoryName } from '@/data/quizData';

interface UserCardProps {
  user: User;
  onSelect: () => void;
  onDelete: () => void;
}

export default function UserCard({ user, onSelect, onDelete }: UserCardProps) {
  const progressPercentage = (user.completedLevels.length / 15) * 100;

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{user.username}</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3" onClick={onSelect}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium">{user.totalPoints} Points</span>
          </div>
          <Badge variant="secondary">
            {user.completedLevels.length}/15 Levels
          </Badge>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Target className="h-4 w-4 text-blue-500" />
            <span className="text-muted-foreground">
              Current: {getCategoryName(user.currentCategory)} - Level {user.currentLevel}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{progressPercentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-primary rounded-full h-2 transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <Button className="w-full mt-2" onClick={onSelect}>
          Continue Quiz
        </Button>
      </CardContent>
    </Card>
  );
}