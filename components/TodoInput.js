import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const TodoInput = ({ value, onChangeText, onSubmit }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.inputContainer, { backgroundColor: theme.surface }]}>
      <View style={[styles.checkbox, { borderColor: theme.border }]} />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        placeholder="Create a new todo..."
        placeholderTextColor={theme.textSecondary}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType="done"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 5,
    marginBottom: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});

export default TodoInput;