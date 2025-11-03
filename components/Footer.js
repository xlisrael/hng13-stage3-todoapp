import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const Footer = ({ 
  itemsLeft, 
  filter, 
  onFilterChange, 
  onClearCompleted 
}) => {
  const { theme } = useTheme();

  const FilterButton = ({ label, value }) => (
    <TouchableOpacity onPress={() => onFilterChange(value)}>
      <Text style={[
        styles.filterText,
        { 
          color: filter === value ? theme.primary : theme.textSecondary 
        }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <>
      {/* Desktop Footer */}
      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <Text style={[styles.itemsLeft, { color: theme.textSecondary }]}>
          {itemsLeft} items left
        </Text>
        
        <View style={styles.filters}>
          <FilterButton label="All" value="all" />
          <FilterButton label="Active" value="active" />
          <FilterButton label="Completed" value="completed" />
        </View>

        <TouchableOpacity onPress={onClearCompleted}>
          <Text style={[styles.clearText, { color: theme.textSecondary }]}>
            Clear Completed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Mobile Filters */}
      <View style={[styles.mobileFilters, { backgroundColor: theme.surface }]}>
        <FilterButton label="All" value="all" />
        <FilterButton label="Active" value="active" />
        <FilterButton label="Completed" value="completed" />
      </View>

      {/* Drag Hint */}
      <Text style={[styles.dragHint, { color: theme.textSecondary }]}>
        Drag and drop to reorder list
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
  },
  itemsLeft: {
    fontSize: 14,
  },
  filters: {
    flexDirection: 'row',
    gap: 18,
  },
  filterText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  clearText: {
    fontSize: 14,
  },
  mobileFilters: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    padding: 16,
    borderRadius: 5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 40,
  },
  dragHint: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 20,
  },
});

export default Footer;