import { renderHook, act } from '@testing-library/react-native';

import { useTaskManager } from '../useTaskManager';

describe('useTaskManager', () => {
  it('should initialize with empty tasks', () => {
    const { result } = renderHook(() => useTaskManager());
    expect(result.current.tasks).toEqual([]);
    expect(result.current.counts).toEqual({ total: 0, completed: 0 });
  });

  it('should add a task successfully', () => {
    const { result } = renderHook(() => useTaskManager());
    
    act(() => {
      const response = result.current.addTask('Buy Milk');
      expect(response.success).toBe(true);
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].text).toBe('Buy Milk');
    expect(result.current.tasks[0].completed).toBe(false);
  });

  it('should prevent duplicate tasks (case-insensitive)', () => {
    const { result } = renderHook(() => useTaskManager());
    
    act(() => {
      result.current.addTask('Buy Milk');
    });

    act(() => {
      const response = result.current.addTask('buy milk'); // duplicate
      expect(response.success).toBe(false);
      expect(response.message).toBe('Task already exists');
    });

    expect(result.current.tasks).toHaveLength(1);
  });

  it('should toggle task completion status', () => {
    const { result } = renderHook(() => useTaskManager());
    
    act(() => {
      result.current.addTask('Buy Milk');
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(true);
    expect(result.current.counts.completed).toBe(1);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(false);
  });

  it('should delete a task', () => {
    const { result } = renderHook(() => useTaskManager());
    
    act(() => {
      result.current.addTask('Delete Me');
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(taskId);
    });

    expect(result.current.tasks).toHaveLength(0);
  });

  it('should sort completed tasks to the bottom', () => {
    const { result } = renderHook(() => useTaskManager());
    
    act(() => {
      result.current.addTask('Task A'); // Active
    });

    act(() => {
      result.current.addTask('Task B'); // Active
    });

    const idA = result.current.tasks.find(t => t.text === 'Task A')!.id;

    act(() => {
      result.current.toggleTask(idA); // Complete Task A
    });

    // Task B (Active) should be first, Task A (Completed) should be second
    expect(result.current.tasks[0].text).toBe('Task B');
    expect(result.current.tasks[1].text).toBe('Task A');
  });
});
