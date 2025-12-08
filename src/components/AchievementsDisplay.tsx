import { useAchievements } from '@/hooks/useAchievements';
import { AchievementBadge } from './AchievementBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Lock, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export const AchievementsDisplay = () => {
  const { loading, getUnlockedAchievements, getLockedAchievements } = useAchievements();
  
  const unlockedAchievements = getUnlockedAchievements();
  const lockedAchievements = getLockedAchievements();

  if (loading) {
    return (
      <Card className="bg-gradient-card border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="w-16 h-16 rounded-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-card border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          Kung Fu Achievements
          <span className="text-sm font-normal text-muted-foreground ml-2">
            ({unlockedAchievements.length}/{unlockedAchievements.length + lockedAchievements.length})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="unlocked" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="unlocked" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Unlocked ({unlockedAchievements.length})
            </TabsTrigger>
            <TabsTrigger value="locked" className="gap-2">
              <Lock className="h-4 w-4" />
              Locked ({lockedAchievements.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="unlocked">
            {unlockedAchievements.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No achievements unlocked yet. Start your journey, young warrior!
              </p>
            ) : (
              <div className="flex gap-4 flex-wrap">
                {unlockedAchievements.map((achievement) => (
                  <AchievementBadge
                    key={achievement.id}
                    achievement={achievement}
                    unlocked={true}
                    unlockedAt={achievement.unlockedAt}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="locked">
            {lockedAchievements.length === 0 ? (
              <p className="text-center text-primary py-8 font-semibold">
                🎉 You've unlocked all achievements! You are the true Dragon Warrior!
              </p>
            ) : (
              <div className="flex gap-4 flex-wrap">
                {lockedAchievements.map((achievement) => (
                  <AchievementBadge
                    key={achievement.id}
                    achievement={achievement}
                    unlocked={false}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
