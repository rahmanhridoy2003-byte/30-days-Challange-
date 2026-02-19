export type Category = 'beginner' | 'achiever' | 'champion';

export interface Task {
  id: string;
  label: string;
  category: Category;
}

// Map of TaskID -> { DayNumber -> boolean }
export interface ProgressState {
  [taskId: string]: {
    [day: number]: boolean;
  };
}
