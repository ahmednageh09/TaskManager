import { useState, useCallback, useMemo, useRef, useEffect } from 'react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface TaskManagerReturn {
  tasks: Task[];
  addTask: (text: string) => { success: boolean; message?: string };
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  counts: {
    total: number;
    completed: number;
  };
}

/**
 * Custom hook for managing tasks state and logic.
 * Encapsulates adding, toggling, deleting, and sorting tasks.
 * 
 * @returns {TaskManagerReturn} Task management methods and state
 */
export const useTaskManager = (): TaskManagerReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  
  const allTaskTextsRef = useRef<Set<string>>(new Set());

  /**
   * Adds a new task to the list if it doesn't already exist.
   * @param {string} text - The task description
   * @returns {{success: boolean, message?: string}} Result of operation
   */
  const addTask = useCallback((text: string) => {
    const normalizedText = text.trim().toLowerCase();
    
    // Check against all known task texts (including pending ones)
    if (allTaskTextsRef.current.has(normalizedText)) {
      return { success: false, message: 'Task already exists' };
    }

    // Immediately add to the set to prevent race conditions
    allTaskTextsRef.current.add(normalizedText);

    setTasks(prevTasks => [
      ...prevTasks,
      { 
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, 
        text: text.trim(), 
        completed: false 
      }
    ]);
    return { success: true };
  }, []);

  /**
   * Toggles the completion status of a task by its ID.
   * Uses functional state updates to ensure reliability.
   * 
   * @param {string} id - The unique identifier of the task
   */
  const toggleTask = useCallback((id: string) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  /**
   * Removes a task from the list by its ID.
   * 
   * @param {string} id - The unique identifier of the task
   */
  const deleteTask = useCallback((id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, []);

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
