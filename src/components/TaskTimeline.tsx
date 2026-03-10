import React from 'react';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { Task } from '@/types';

interface TaskTimelineProps {
  tasks: Task[];
  onViewAllClick?: () => void;
}

const priorityDotColor: Record<Task['priority'], string> = {
  low: 'bg-indigo-500',
  medium: 'bg-violet-500',
  high: 'bg-amber-500',
  urgent: 'bg-rose-500',
};

const formatTaskTime = (date: Date | string) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

const TaskTimeline: React.FC<TaskTimelineProps> = ({ tasks, onViewAllClick }) => {
  const scheduleTasks = tasks
    .filter(t => t.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  if (scheduleTasks.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center">
        <CalendarDays className="mx-auto mb-3 h-10 w-10 text-indigo-300" />
        <p className="font-semibold text-gray-700">No tasks in today&apos;s schedule</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <CalendarDays className="h-5 w-5 text-indigo-500" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Today&apos;s Schedule</h2>
        </div>
        <button
          type="button"
          onClick={onViewAllClick}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        {scheduleTasks.map(task => (
          <div
            key={task.id}
            className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 sm:px-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${priorityDotColor[task.priority]}`}
                />
                <p className="truncate text-lg font-semibold text-slate-900">{task.title}</p>
              </div>
              <p className="mt-0.5 pl-5 text-sm text-slate-500">
                {task.category.toLowerCase() || 'general'} · {task.estimatedTime}m
              </p>
            </div>

            <div className="ml-3 text-base font-bold text-indigo-600">{formatTaskTime(task.dueDate)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskTimeline;
