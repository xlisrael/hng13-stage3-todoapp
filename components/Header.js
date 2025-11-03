import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { theme } = useTheme();

  return (
    <View style={styles.header}>
      <Text style={[styles.title, { color: '#ffffff' }]}>TODO</Text>
      <ThemeToggle />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 15,
  },
});

export default Header;