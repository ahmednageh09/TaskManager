import { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Keyboard } from 'react-native';
import { theme } from '../styles/theme';

interface TaskInputProps {
  onAddTask: (text: string) => boolean | void | { success: boolean, message?: string };
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');
  
  const isInputEmpty = text.trim().length === 0;

  const handleAddTask = () => {
    if (isInputEmpty) return;
    
    const success = onAddTask(text);
    
    if (success) {
        setText('');
        Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        value={text}
        onChangeText={setText}
        placeholderTextColor={theme.colors.text.placeholder}
        accessibilityLabel="Task input field"
      />
      <TouchableOpacity 
        style={[styles.button, isInputEmpty && styles.buttonDisabled]} 
        onPress={handleAddTask}
        disabled={isInputEmpty}
        accessibilityRole="button"
        accessibilityLabel="Add task"
        accessibilityState={{ disabled: isInputEmpty }}
      >
        <View style={styles.iconContainer}>
            <Text style={styles.buttonText}>+</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: theme.colors.surface,
    borderRadius: 25,
    paddingHorizontal: theme.spacing.l,
    fontSize: 16,
    color: theme.colors.text.primary,
    ...theme.shadows.default,
    marginRight: theme.spacing.m,
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.button,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.primaryDisabled,
    shadowOpacity: 0.1,
    elevation: 2,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.text.inverse,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: -2
  }
});

export default TaskInput;
