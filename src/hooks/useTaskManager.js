import { useState, useCallback, useMemo } from 'react';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = useCallback((text) => {
    // trim the text to remove leading and trailing spaces
    const isDuplicate = tasks.some(task => task.text.toLowerCase() === text.trim().toLowerCase());
    
    if (isDuplicate) {
        return { success: false, message: 'Task already exists' };
    }

    setTasks(prevTasks => [
      ...prevTasks,
      { id: Date.now().toString(), text: text.trim(), completed: false }
    ]);
    return { success: true };
  }, [tasks]);

  const toggleTask = useCallback((id) => {
    // toggle the task's completed status
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []);

  // sort the tasks by completed status
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });
  }, [tasks]);

  const completedCount = useMemo(() => 
    tasks.filter(t => t.completed).length, 
  [tasks]);

  const totalCount = tasks.length;

  return {
    tasks: sortedTasks,
    addTask,
    toggleTask,
    deleteTask,
    counts: {
        total: totalCount,
        completed: completedCount
    }
  };
};
