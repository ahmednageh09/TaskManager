import { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

const TaskItem = memo(({ task, onToggle, onDelete }) => {
  return (
    <View style={[styles.container, task.completed && styles.containerCompleted]}>
      <TouchableOpacity 
        style={styles.taskContent} 
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={`Task: ${task.text}`}
        accessibilityHint="Double tap to toggle completion"
      >
        <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]}>
            {task.completed && <Ionicons name="checkmark" size={16} color="white" />}
        </View>
        <Text style={[styles.text, task.completed && styles.textCompleted]}>
          {task.text}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={() => onDelete(task.id)} 
        style={styles.deleteButton}
        accessibilityRole="button"
        accessibilityLabel="Delete task"
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="trash-outline" size={24} color={theme.colors.danger} />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.l,
    marginBottom: theme.spacing.s,
    ...theme.shadows.default,
  },
  containerCompleted: {
    opacity: 0.9,
    backgroundColor: theme.colors.backgroundDisabled,
    elevation: 0,
  },
  taskContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    marginRight: theme.spacing.m,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary, 
  },
  text: {
    fontSize: 16,
    color: theme.colors.text.primary,
    flex: 1,
  },
  textCompleted: {
    textDecorationLine: 'line-through',
    color: theme.colors.text.secondary,
  },
  deleteButton: {
    padding: theme.spacing.xs,
    marginLeft: theme.spacing.s,
  },
});

export default TaskItem;
