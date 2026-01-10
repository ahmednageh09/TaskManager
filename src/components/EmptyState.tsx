import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

const EmptyState: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>No tasks yet</Text>
      <Text style={styles.subtext}>Add a task to get started!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.s,
  },
  subtext: {
    fontSize: 14,
    color: theme.colors.text.placeholder,
  }
});

export default EmptyState;
