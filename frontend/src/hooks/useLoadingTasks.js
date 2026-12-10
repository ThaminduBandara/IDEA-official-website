import { useCallback, useState } from 'react';

export function useLoadingTasks(tasks) {
  const [completedTasks, setCompletedTasks] = useState(() => new Set());

  const markTaskCompleted = useCallback((task) => {
    setCompletedTasks((completed) => {
      if (completed.has(task)) return completed;
      const next = new Set(completed);
      next.add(task);
      return next;
    });
  }, []);

  return {
    isLoading: tasks.some((task) => !completedTasks.has(task)),
    markTaskCompleted,
  };
}
