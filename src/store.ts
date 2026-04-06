import { create } from 'zustand';

export type Category = 'Food' | 'Travel' | 'Shopping' | 'Bills' | 'Savings' | 'Income' | 'Entertainment';
export const CATEGORIES: Category[] = ['Food', 'Travel', 'Shopping', 'Bills', 'Savings', 'Income', 'Entertainment'];

export interface StoryCard {
  id: string;
  type: 'expense' | 'income' | 'insight' | 'milestone';
  amount?: number;
  category?: Category;
  title: string;
  date: Date;
  icon?: string;
  color?: 'purple' | 'blue' | 'cyan' | 'green' | 'orange' | 'red';
}

interface AnalyticsData {
  monthly: { name: string; spent: number }[];
  categories: { name: string; value: number; color: string }[];
}

interface UserState {
  balance: number;
  monthlyBudget: number;
  spentThisMonth: number;
}

interface AppState {
  user: UserState;
  stories: StoryCard[];
  analytics: AnalyticsData;
  addExpense: (amount: number, category: Category, note: string) => void;
  generateInsight: () => void;
}

const initialStories: StoryCard[] = [
  {
    id: '1',
    type: 'milestone',
    title: 'Stored ₹500 in your emergency fund 🎉',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2), 
    color: 'green',
  },
  {
    id: '2',
    type: 'insight',
    title: 'Weekend coffee spend up by ₹450 ☕️',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24), 
    color: 'orange',
  },
  {
    id: '3',
    type: 'expense',
    amount: 250,
    category: 'Food',
    title: 'Spent ₹250 on lunch 🥪',
    date: new Date(Date.now() - 1000 * 60 * 60 * 48), 
    color: 'purple',
    icon: '🍔',
  },
  {
    id: '4',
    type: 'expense',
    amount: 1200,
    category: 'Shopping',
    title: 'Bought essentials for ₹1200 🛍️',
    date: new Date(Date.now() - 1000 * 60 * 60 * 72), 
    color: 'blue',
    icon: '🛍️',
  }
];

const initialAnalytics: AnalyticsData = {
  monthly: [
    { name: 'Jan', spent: 4000 },
    { name: 'Feb', spent: 3000 },
    { name: 'Mar', spent: 2000 },
    { name: 'Apr', spent: 2780 },
    { name: 'May', spent: 1890 },
    { name: 'Jun', spent: 2390 },
    { name: 'Jul', spent: 3490 },
  ],
  categories: [
    { name: 'Food', value: 4500, color: '#3b82f6' },
    { name: 'Shopping', value: 3000, color: '#8b5cf6' },
    { name: 'Bills', value: 2500, color: '#22d3ee' },
    { name: 'Travel', value: 2000, color: '#10b981' },
    { name: 'Misc', value: 500, color: '#f59e0b' },
  ]
};

export const useStore = create<AppState>((set) => ({
  user: {
    balance: 45000,
    monthlyBudget: 30000,
    spentThisMonth: 12500,
  },
  stories: initialStories,
  analytics: initialAnalytics,
  addExpense: (amount, category, note) => set((state) => {
    const newStory: StoryCard = {
      id: Math.random().toString(36).substring(7),
      type: 'expense',
      amount,
      category,
      title: `Spent ₹${amount} on ${note || category}`,
      date: new Date(),
      color: 'purple',
    };
    return {
      user: {
        ...state.user,
        balance: state.user.balance - amount,
        spentThisMonth: state.user.spentThisMonth + amount,
      },
      stories: [newStory, ...state.stories],
    };
  }),
  generateInsight: () => set((state) => {
     const insights = [
      "You're 20% under budget this month! Keep it up 📈",
      "Food delivery costs are ₹1,200 higher than last month 🛵",
      "Savings are on track for your Goa trip goal! 🌴",
    ]
    const randomInsight = insights[Math.floor(Math.random() * insights.length)];
    const newInsight: StoryCard = {
       id: Math.random().toString(36).substring(7),
       type: 'insight',
       title: randomInsight,
       date: new Date(),
       color: 'cyan'
    }
     return {
      stories: [newInsight, ...state.stories]
     }
  })
}));
