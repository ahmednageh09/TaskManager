import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TaskInput from './src/components/TaskInput';
import TaskItem from './src/components/TaskItem';
import Toast from './src/components/Toast';
import EmptyState from './src/components/EmptyState';
import { theme } from './src/styles/theme';
import { useTaskManager } from './src/hooks/useTaskManager';

interface ToastState {
  visible: boolean;
  message: string;
}

export default function App() {
  const { tasks, addTask, toggleTask, deleteTask, counts } = useTaskManager();
  const [toast, setToast] = useState<ToastState>({ visible: false, message: '' });

  const handleAddTask = (text: string) => {
    const result = addTask(text);
    if (!result.success) {
      setToast({ visible: true, message: result.message || 'An error occurred' });
      return false;
    }
    return true;
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    setToast({ visible: true, message: 'Task deleted successfully' });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
        <View style={styles.header}>
          <Text style={styles.title}>My Tasks</Text>
          <Text style={styles.subtitle}>
              {counts.total > 0 ? `${counts.completed}/${counts.total} Done` : 'No tasks'}
          </Text>
        </View>

        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <FlatList
            data={tasks}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TaskItem 
                task={item} 
                onToggle={toggleTask} 
                onDelete={handleDeleteTask} 
              />
            )}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <EmptyState />
            }
          />
          
          <View style={styles.inputWrapper}>
            <Toast 
              visible={toast.visible} 
              message={toast.message} 
              onHide={hideToast} 
            />
            <TaskInput onAddTask={handleAddTask} />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.l,
    paddingTop: theme.spacing.m, 
    paddingBottom: theme.spacing.s,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  keyboardView: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: theme.spacing.l,
    paddingTop: theme.spacing.s,
    paddingBottom: 100,
  },
  inputWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.l,
    paddingTop: theme.spacing.s,
    paddingBottom: theme.spacing.l,
    backgroundColor: theme.colors.background, 
  },
});
