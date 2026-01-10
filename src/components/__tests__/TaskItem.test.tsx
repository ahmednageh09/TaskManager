import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import TaskItem from '../TaskItem';
import { Task } from '../../hooks/useTaskManager';

jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Ionicons: (props: any) => React.createElement(View, props),
  };
});

describe('TaskItem', () => {
  const mockTask: Task = {
    id: '1',
    text: 'Test Task',
    completed: false,
  };

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnToggle.mockClear();
    mockOnDelete.mockClear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render task text correctly', () => {
    const { getByText } = render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete} 
      />
    );

    expect(getByText('Test Task')).toBeTruthy();
  });

  it('should call onToggle when tapped', () => {
    const { getByText } = render(
        <TaskItem 
          task={mockTask} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete} 
        />
      );
  
      fireEvent.press(getByText('Test Task'));
      expect(mockOnToggle).toHaveBeenCalledWith('1');
  });

  it('should call onDelete when delete button is tapped', async () => {
    const { getByLabelText } = render(
        <TaskItem 
            task={mockTask} 
            onToggle={mockOnToggle} 
            onDelete={mockOnDelete} 
        />
    );
    
    fireEvent.press(getByLabelText('Delete task'));
    
    // Fast-forward the animation (300ms duration) wrapped in act
    await act(async () => {
      jest.runAllTimers();
    });
    
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });
  
  it('should display checkmark when completed', () => {
     const completedTask = { ...mockTask, completed: true };
     const { getByRole } = render(
        <TaskItem 
            task={completedTask} 
            onToggle={mockOnToggle} 
            onDelete={mockOnDelete} 
        />
    );
     // We look for accessibility role 'checkbox' and check its state
     const checkbox = getByRole('checkbox');
     expect(checkbox.props.accessibilityState.checked).toBe(true);
  });
});
