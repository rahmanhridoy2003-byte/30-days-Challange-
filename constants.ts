import { Task } from './types';

// Bengali numerals for days 1-30
export const BENGALI_NUMERALS = [
  '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০', 
  '১১', '১২', '১৩', '১৪', '১৫', '১৬', '১৭', '১৮', '১৯', '২০', 
  '২১', '২২', '২৩', '২৪', '২৫', '২৬', '২৭', '২৮', '২৯', '৩০'
];

export const TASKS: Task[] = [
  // Beginner (Blue)
  { id: 'b1', label: 'ফজর আদায় করেছি', category: 'beginner' },
  { id: 'b2', label: 'যোহর আদায় করেছি', category: 'beginner' },
  { id: 'b3', label: 'আসর আদায় করেছি', category: 'beginner' },
  { id: 'b4', label: 'মাগরিব আদায় করেছি', category: 'beginner' },
  { id: 'b5', label: 'ঈশা আদায় করেছি', category: 'beginner' },
  { id: 'b6', label: 'চোখের হিফাজত করেছি', category: 'beginner' },
  { id: 'b7', label: 'গীবত করিনি', category: 'beginner' },
  { id: 'b8', label: 'গান শুনিনি', category: 'beginner' },
  { id: 'b9', label: 'কারো সাথে খারাপ ব্যবহার করিনি', category: 'beginner' },
  { id: 'b10', label: '৫ টাকা দান করেছি', category: 'beginner' },
  { id: 'b11', label: '৫ পৃষ্ঠা কুর’আন তিলাওয়াত করেছি', category: 'beginner' },
  
  // Achiever (Pink)
  { id: 'a1', label: '১০০ বার ইস্তিগফার পাঠ করেছি', category: 'achiever' },
  { id: 'a2', label: '১০০ বার দরুদ পাঠ করেছি', category: 'achiever' },
  { id: 'a3', label: 'তারাবীহ আদায় করেছি', category: 'achiever' },
  { id: 'a4', label: '১ পৃষ্ঠা অর্থসহ কুর’আন পড়েছি', category: 'achiever' },
  { id: 'a5', label: 'সকালের আযকারসমূহ পাঠ করেছি', category: 'achiever' },
  { id: 'a6', label: 'সন্ধ্যার আযকারসমূহ পাঠ করেছি', category: 'achiever' },

  // Champion (Gold)
  { id: 'c1', label: '৫ ওয়াক্ত জাম’আতের সাথে আদায় করেছি', category: 'champion' },
  { id: 'c2', label: 'তাহাজ্জুদ আদায় করেছি', category: 'champion' },
  { id: 'c3', label: '১ পারা কুর’আন তিলাওয়াত করেছি', category: 'champion' },
  { id: 'c4', label: '২০ পৃষ্ঠা ইলম অর্জন করেছি', category: 'champion' },
  { id: 'c5', label: 'প্রয়োজন ছাড়া নেট ব্যবহার করিনি', category: 'champion' },
];

export const CATEGORY_COLORS = {
  beginner: 'bg-sky-100 hover:bg-sky-200 border-sky-200',
  achiever: 'bg-pink-100 hover:bg-pink-200 border-pink-200',
  champion: 'bg-amber-100 hover:bg-amber-200 border-amber-200',
};

export const CATEGORY_LABELS = {
  beginner: 'বিগিনার',
  achiever: 'অ্যাচিভার',
  champion: 'চ্যাম্পিয়ন',
};
