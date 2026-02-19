import React, { useState, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { TASKS, BENGALI_NUMERALS, CATEGORY_COLORS, CATEGORY_LABELS } from './constants';
import { ProgressState, Task } from './types';
import { Moon, Check, Trash2, Save, Info } from 'lucide-react';

const App: React.FC = () => {
  const [progress, setProgress] = useState<ProgressState>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ramadan_reset_progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever progress changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('ramadan_reset_progress', JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const toggleTask = (taskId: string, dayIndex: number) => {
    setProgress((prev) => {
      const taskProgress = prev[taskId] || {};
      const newStatus = !taskProgress[dayIndex];
      
      const newTaskProgress = { ...taskProgress };
      if (newStatus) {
        newTaskProgress[dayIndex] = true;
      } else {
        delete newTaskProgress[dayIndex];
      }

      return {
        ...prev,
        [taskId]: newTaskProgress,
      };
    });
  };

  const getTaskTotal = (taskId: string): number => {
    const taskData = progress[taskId];
    if (!taskData) return 0;
    return Object.values(taskData).filter(Boolean).length;
  };

  const resetAll = useCallback(() => {
    if (confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত অগ্রগতি মুছে ফেলতে চান?')) {
      setProgress({});
    }
  }, []);

  const getRowColor = (category: Task['category']) => {
    return CATEGORY_COLORS[category];
  };

  return (
    <div className="min-h-screen pb-12 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] bg-fixed">
      {/* Header */}
      <header className="bg-sky-900 text-white py-6 px-4 shadow-lg border-b-4 border-amber-400 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
           <Moon size={150} />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <div className="flex justify-center items-center gap-3 mb-2">
            <Moon className="text-amber-400" />
            <h1 className="text-2xl md:text-3xl font-bold">রমাদ্বান: ৩০ দিনের RESET চ্যালেঞ্জ</h1>
            <Moon className="text-amber-400 transform scale-x-[-1]" />
          </div>
          <p className="text-sky-200 text-sm md:text-base">আপনার ইবাদত ও অভ্যাসের প্রগতি ট্র্যাক করুন</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto mt-6 px-2 md:px-4">
        
        {/* Actions Bar */}
        <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-lg shadow-sm border border-slate-200">
           <div className="flex items-center gap-2 text-sm text-slate-600">
             <Info size={16} />
             <span className="hidden sm:inline">টিক মার্ক দিতে বক্সে ক্লিক করুন। তথ্য স্বয়ংক্রিয়ভাবে সেভ হবে।</span>
             <span className="sm:hidden">বক্সে ক্লিক করুন।</span>
           </div>
           <button 
             onClick={resetAll}
             className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors text-sm font-medium border border-red-200"
           >
             <Trash2 size={16} />
             <span>রিসেট</span>
           </button>
        </div>

        {/* Table Container - Horizontal Scroll on Mobile */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 relative">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-sky-900 text-white">
                <tr>
                  <th className="p-3 sticky left-0 z-20 bg-sky-900 w-48 md:w-64 min-w-[200px] border-r border-sky-700 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)]">
                    চ্যালেঞ্জ সমূহ
                  </th>
                  {BENGALI_NUMERALS.map((num, idx) => (
                    <th key={idx} className="p-2 min-w-[35px] text-center font-medium border-l border-sky-800">
                      {num}
                    </th>
                  ))}
                  <th className="p-2 min-w-[50px] text-center font-bold bg-amber-500 text-sky-900 sticky right-0 z-10 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.3)]">
                    মোট
                  </th>
                </tr>
              </thead>
              <tbody>
                {TASKS.map((task) => {
                  const total = getTaskTotal(task.id);
                  const isCompleted = (dayIdx: number) => !!progress[task.id]?.[dayIdx];
                  const rowClass = getRowColor(task.category);

                  return (
                    <tr key={task.id} className={`group transition-colors ${rowClass}`}>
                      {/* Sticky Task Label */}
                      <td className={`p-3 sticky left-0 z-10 font-medium text-slate-800 border-r border-slate-300 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] ${rowClass}`}>
                        {task.label}
                      </td>

                      {/* Day Cells */}
                      {BENGALI_NUMERALS.map((_, dayIdx) => (
                        <td 
                          key={dayIdx} 
                          className="p-1 border-l border-slate-300/50 text-center relative"
                        >
                          <button
                            onClick={() => toggleTask(task.id, dayIdx)}
                            className={`
                              w-full h-8 md:h-full min-h-[32px] flex items-center justify-center rounded transition-all duration-200
                              ${isCompleted(dayIdx) 
                                ? 'bg-sky-600 text-white shadow-sm scale-90' 
                                : 'hover:bg-black/5'
                              }
                            `}
                            aria-label={`Day ${dayIdx + 1}, ${task.label}`}
                          >
                            {isCompleted(dayIdx) && <Check size={16} strokeWidth={3} />}
                          </button>
                        </td>
                      ))}

                      {/* Total Column */}
                      <td className="p-2 text-center font-bold text-sky-900 bg-white/50 sticky right-0 z-10 border-l border-slate-300 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                        {total > 0 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-900 text-white text-xs">
                            {total}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-8 pb-8">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-sky-200 border border-sky-400"></span>
            <span className="text-slate-700 font-medium">{CATEGORY_LABELS.beginner}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-pink-200 border border-pink-400"></span>
            <span className="text-slate-700 font-medium">{CATEGORY_LABELS.achiever}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-amber-200 border border-amber-400"></span>
            <span className="text-slate-700 font-medium">{CATEGORY_LABELS.champion}</span>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
