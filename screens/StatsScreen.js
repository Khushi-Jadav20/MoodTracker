import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const StatsScreen = () => {
const [stats, setStats] = useState({});
  useEffect(() => {
    loadStats();
  }, []);
  const loadStats = async () => {
    try {
      const storedMoods = await AsyncStorage.getItem('moods');
      if (storedMoods) {
        const moods = JSON.parse(storedMoods);
        const moodCounts = {};
        
        moods.forEach(mood => {
          moodCounts[mood.mood] = (moodCounts[mood.mood] || 0) + 1;
        });
        setStats(moodCounts);
      }
    } catch (error) {
      console.error('Failed to load stats', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mood Statistics</Text>
      {Object.keys(stats).length > 0 ? (
        Object.entries(stats).map(([mood, count]) => (
          <View key={mood} style={styles.statItem}>
            <Text style={styles.moodText}>{mood}</Text>
            <Text style={styles.countText}>{count} times</Text>
          </View>
        ))
      ) : (
        <Text>No data available</Text>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFE9EC',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FF4C60',
    marginBottom: 25,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFD1DC',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#FF4C60',
  },
  moodText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  countText: {
    fontSize: 18,
    color: '#000',
  },
});
export default StatsScreen;



