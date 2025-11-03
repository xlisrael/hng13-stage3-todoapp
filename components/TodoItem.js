import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const TodoItem = ({ item, onToggle, onDelete }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.todoItem, { borderBottomColor: theme.border }]}>
      <TouchableOpacity 
        style={[
          styles.checkbox, 
          { 
            borderColor: theme.border,
            backgroundColor: item.completed ? theme.primary : 'transparent'
          }
        ]}
        onPress={() => onToggle(item.id)}
      >
        {item.completed && (
          <Ionicons name="checkmark" size={14} color="#ffffff" />
        )}
      </TouchableOpacity>
      <Text style={[
        styles.todoText,
        { 
          color: item.completed ? theme.textMuted : theme.text,
          textDecorationLine: item.completed ? 'line-through' : 'none'
        }
      ]}>
        {item.text}
      </Text>
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => onDelete(item.id)}
      >
        <Ionicons name="close" size={20} color={theme.textMuted} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
  },
  deleteButton: {
    padding: 4,
  },
});

export default TodoItem;