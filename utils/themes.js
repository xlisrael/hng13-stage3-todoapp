// utils/themes.js
import { StyleSheet } from 'react-native';

export const themes = {
  light: {
    background: '#fafafa',
    surface: '#ffffff',
    text: '#484b6a',
    textSecondary: '#9394a5',
    textMuted: '#d2d3db',
    border: '#e4e5f1',
    primary: '#c058f3',
    gradient: ['#57ddff', '#c058f3'],
    shadow: '#000000',
  },
  dark: {
    background: '#161722',
    surface: '#25273c',
    text: '#cacde8',
    textSecondary: '#777a92',
    textMuted: '#4d5066',
    border: '#393a4c',
    primary: '#c058f3',
    gradient: ['#57ddff', '#c058f3'],
    shadow: '#000000',
  }
};

// Optional: You can use this function in components if needed
export const getThemeStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  headerBackground: {
    backgroundColor: theme.background,
  },
  inputContainer: {
    backgroundColor: theme.surface,
  },
  todoList: {
    backgroundColor: theme.surface,
    shadowColor: theme.shadow,
  },
  todoItem: {
    borderBottomColor: theme.border,
  },
  checkbox: {
    borderColor: theme.border,
  },
  input: {
    color: theme.text,
  },
  todoText: {
    color: theme.text,
  },
  itemsLeft: {
    color: theme.textSecondary,
  },
  filterText: {
    color: theme.textSecondary,
  },
  clearText: {
    color: theme.textSecondary,
  },
  dragHint: {
    color: theme.textSecondary,
  },
});