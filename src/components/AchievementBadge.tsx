import { Achievement, getTierColor, getTierBorder } from '@/data/achievements';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface AchievementBadgeProps {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AchievementBadge = ({ 
  achievement, 
  unlocked, 
  unlockedAt,
  size = 'md' 
}: AchievementBadgeProps) => {
  const IconComponent = Icons[achievement.icon as keyof typeof Icons] as React.ElementType || Icons.Award;
  
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 'h-5 w-5',
    md: 'h-7 w-7',
    lg: 'h-9 w-9',
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            'relative rounded-full flex items-center justify-center border-2 transition-all duration-300',
            sizeClasses[size],
            unlocked ? [
              'bg-gradient-to-br',
              getTierColor(achievement.tier),
              getTierBorder(achievement.tier),
              'shadow-lg hover:scale-110 cursor-pointer',
              achievement.tier === 'legendary' && 'animate-pulse'
            ] : [
              'bg-muted/50 border-muted-foreground/20',
              'opacity-50 grayscale'
            ]
          )}
        >
          <IconComponent 
            className={cn(
              iconSizes[size],
              unlocked ? 'text-white drop-shadow-md' : 'text-muted-foreground/50'
            )} 
          />
          {unlocked && achievement.tier === 'legendary' && (
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        <div className="space-y-1">
          <p className="font-bold text-sm">{achievement.name}</p>
          <p className="text-xs text-muted-foreground">{achievement.description}</p>
          {unlocked && unlockedAt && (
            <p className="text-xs text-primary">
              Unlocked: {new Date(unlockedAt).toLocaleDateString()}
            </p>
          )}
          {!unlocked && (
            <p className="text-xs text-muted-foreground/70 italic">Locked</p>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
