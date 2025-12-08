import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { achievements, Achievement } from '@/data/achievements';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useAudio } from '@/contexts/AudioContext';

interface UserAchievement {
  achievement_id: string;
  unlocked_at: string;
}

export const useAchievements = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { playCelebrationSound } = useAudio();
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUserAchievements = useCallback(async () => {
    if (!user) {
      setUserAchievements([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('user_achievements')
      .select('achievement_id, unlocked_at')
      .eq('user_id', user.id);

    if (!error && data) {
      setUserAchievements(data);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchUserAchievements();
  }, [fetchUserAchievements]);

  const unlockAchievement = useCallback(async (achievementId: string) => {
    if (!user) return false;

    // Check if already unlocked
    if (userAchievements.some(a => a.achievement_id === achievementId)) {
      return false;
    }

    const { error } = await supabase
      .from('user_achievements')
      .insert({
        user_id: user.id,
        achievement_id: achievementId,
      });

    if (error) {
      return false;
    }

    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement) {
      playCelebrationSound();
      toast({
        title: '🎉 Achievement Unlocked!',
        description: `${achievement.name}: ${achievement.description}`,
      });
    }

    await fetchUserAchievements();
    return true;
  }, [user, userAchievements, toast, playCelebrationSound, fetchUserAchievements]);

  const checkAndUnlockAchievements = useCallback(async () => {
    if (!user) return;

    // Fetch user stats
    const [
      { count: topicsCount },
      { count: problemsCount },
      { count: notesCount },
      { count: leetcodeSolvedCount },
      { count: customProblemsCount },
    ] = await Promise.all([
      supabase.from('topics').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
      supabase.from('solutions').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
      supabase.from('user_notes').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
      supabase.from('user_leetcode_progress').select('*', { count: 'exact', head: true }).eq('user_id', user.id).eq('status', 'solved'),
      supabase.from('user_custom_problems').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
    ]);

    const stats = {
      topics_completed: topicsCount || 0,
      problems_solved: problemsCount || 0,
      notes_created: notesCount || 0,
      leetcode_solved: leetcodeSolvedCount || 0,
      custom_problems: customProblemsCount || 0,
    };

    // Check each achievement
    for (const achievement of achievements) {
      if (userAchievements.some(a => a.achievement_id === achievement.id)) {
        continue; // Already unlocked
      }

      const statKey = achievement.requirement.type as keyof typeof stats;
      if (statKey in stats && stats[statKey] >= achievement.requirement.count) {
        await unlockAchievement(achievement.id);
      }
    }
  }, [user, userAchievements, unlockAchievement]);

  const getUnlockedAchievements = useCallback((): (Achievement & { unlockedAt: string })[] => {
    return userAchievements
      .map(ua => {
        const achievement = achievements.find(a => a.id === ua.achievement_id);
        return achievement ? { ...achievement, unlockedAt: ua.unlocked_at } : null;
      })
      .filter((a): a is Achievement & { unlockedAt: string } => a !== null);
  }, [userAchievements]);

  const getLockedAchievements = useCallback((): Achievement[] => {
    return achievements.filter(a => !userAchievements.some(ua => ua.achievement_id === a.id));
  }, [userAchievements]);

  return {
    loading,
    userAchievements,
    achievements,
    unlockAchievement,
    checkAndUnlockAchievements,
    getUnlockedAchievements,
    getLockedAchievements,
    refetch: fetchUserAchievements,
  };
};
