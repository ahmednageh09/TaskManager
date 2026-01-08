import { useState, useCallback, useMemo } from 'react';

/**
 * Custom hook for managing tasks state and logic.
 * Encapsulates adding, toggling, deleting, and sorting tasks.
 * 
 * @returns {Object} Task management methods and state
 * @property {Array} tasks - List of tasks sorted by completion status
 * @property {Function} addTask - Function to add a new task (returns success status)
 * @property {Function} toggleTask - Function to toggle task completion
 * @property {Function} deleteTask - Function to delete a task
 * @property {Object} counts - Statistics about tasks { total, completed }
 */
export const useTaskManager = () => {
  const [tasks, setTasks] = useState([]);

  /**
   * Adds a new task to the list if it doesn't already exist.
   * @param {string} text - The task description
   * @returns {{success: boolean, message?: string}} Result of operation
   */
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
