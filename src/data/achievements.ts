export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'legendary';
  category: 'topics' | 'problems' | 'notes' | 'streak' | 'special';
  requirement: {
    type: 'topics_completed' | 'problems_solved' | 'notes_created' | 'leetcode_solved' | 'custom_problems' | 'special';
    count: number;
  };
}

export const achievements: Achievement[] = [
  // Topic Achievements
  {
    id: 'first_scroll',
    name: 'First Scroll',
    description: 'Create your first topic - every journey begins with a single step',
    icon: 'Scroll',
    tier: 'bronze',
    category: 'topics',
    requirement: { type: 'topics_completed', count: 1 }
  },
  {
    id: 'bamboo_student',
    name: 'Bamboo Student',
    description: 'Master 5 topics like bamboo bending in the wind',
    icon: 'Leaf',
    tier: 'silver',
    category: 'topics',
    requirement: { type: 'topics_completed', count: 5 }
  },
  {
    id: 'furious_five',
    name: 'Furious Five',
    description: 'Complete 10 topics - you fight with the skill of the Furious Five!',
    icon: 'Star',
    tier: 'gold',
    category: 'topics',
    requirement: { type: 'topics_completed', count: 10 }
  },
  {
    id: 'code_sensei',
    name: 'Code Sensei',
    description: 'Master 20 topics - your kung fu is strong!',
    icon: 'GraduationCap',
    tier: 'legendary',
    category: 'topics',
    requirement: { type: 'topics_completed', count: 20 }
  },

  // Problem Solving Achievements
  {
    id: 'noodle_soup',
    name: 'Secret Ingredient',
    description: 'Solve your first problem - the secret ingredient is nothing!',
    icon: 'Soup',
    tier: 'bronze',
    category: 'problems',
    requirement: { type: 'problems_solved', count: 1 }
  },
  {
    id: 'inner_peace',
    name: 'Inner Peace',
    description: 'Solve 10 problems with the calm of Master Shifu',
    icon: 'Sparkles',
    tier: 'silver',
    category: 'problems',
    requirement: { type: 'problems_solved', count: 10 }
  },
  {
    id: 'bamboo_master',
    name: 'Bamboo Master',
    description: 'Solve 25 problems - as flexible as bamboo!',
    icon: 'Award',
    tier: 'gold',
    category: 'problems',
    requirement: { type: 'problems_solved', count: 25 }
  },
  {
    id: 'dragon_warrior',
    name: 'Dragon Warrior',
    description: 'Solve 50 problems - you are the Dragon Warrior!',
    icon: 'Flame',
    tier: 'legendary',
    category: 'problems',
    requirement: { type: 'problems_solved', count: 50 }
  },

  // LeetCode Achievements
  {
    id: 'leetcode_beginner',
    name: 'Noodle Dreams',
    description: 'Solve your first LeetCode problem',
    icon: 'Code',
    tier: 'bronze',
    category: 'problems',
    requirement: { type: 'leetcode_solved', count: 1 }
  },
  {
    id: 'leetcode_warrior',
    name: 'Jade Palace Student',
    description: 'Solve 15 LeetCode problems',
    icon: 'Swords',
    tier: 'silver',
    category: 'problems',
    requirement: { type: 'leetcode_solved', count: 15 }
  },
  {
    id: 'leetcode_master',
    name: 'Valley Champion',
    description: 'Solve 30 LeetCode problems',
    icon: 'Trophy',
    tier: 'gold',
    category: 'problems',
    requirement: { type: 'leetcode_solved', count: 30 }
  },
  {
    id: 'leetcode_legend',
    name: 'Oogway\'s Chosen',
    description: 'Solve 50 LeetCode problems - there are no accidents',
    icon: 'Crown',
    tier: 'legendary',
    category: 'problems',
    requirement: { type: 'leetcode_solved', count: 50 }
  },

  // Notes Achievements
  {
    id: 'first_wisdom',
    name: 'First Wisdom',
    description: 'Write your first note - preserve your knowledge',
    icon: 'BookOpen',
    tier: 'bronze',
    category: 'notes',
    requirement: { type: 'notes_created', count: 1 }
  },
  {
    id: 'scroll_keeper',
    name: 'Scroll Keeper',
    description: 'Create 10 notes - becoming a keeper of wisdom',
    icon: 'Library',
    tier: 'silver',
    category: 'notes',
    requirement: { type: 'notes_created', count: 10 }
  },
  {
    id: 'ancient_wisdom',
    name: 'Ancient Wisdom',
    description: 'Create 25 notes - your wisdom rivals the ancients',
    icon: 'ScrollText',
    tier: 'gold',
    category: 'notes',
    requirement: { type: 'notes_created', count: 25 }
  },

  // Custom Problems Achievements
  {
    id: 'custom_warrior',
    name: 'Custom Warrior',
    description: 'Add your first custom problem',
    icon: 'PlusCircle',
    tier: 'bronze',
    category: 'problems',
    requirement: { type: 'custom_problems', count: 1 }
  },
  {
    id: 'problem_collector',
    name: 'Problem Collector',
    description: 'Add 10 custom problems to your dojo',
    icon: 'Layers',
    tier: 'silver',
    category: 'problems',
    requirement: { type: 'custom_problems', count: 10 }
  },
];

export const getTierColor = (tier: Achievement['tier']): string => {
  switch (tier) {
    case 'bronze':
      return 'from-amber-600 to-amber-800';
    case 'silver':
      return 'from-slate-300 to-slate-500';
    case 'gold':
      return 'from-yellow-400 to-amber-500';
    case 'legendary':
      return 'from-purple-500 via-pink-500 to-red-500';
  }
};

export const getTierBorder = (tier: Achievement['tier']): string => {
  switch (tier) {
    case 'bronze':
      return 'border-amber-700';
    case 'silver':
      return 'border-slate-400';
    case 'gold':
      return 'border-yellow-500';
    case 'legendary':
      return 'border-purple-500';
  }
};
