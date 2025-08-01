import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HistoryScreen = ({ navigation }) => {
  const [moods, setMoods] = useState([]);

  useEffect(() => {
    loadMoods();
  }, []);

  const loadMoods = async () => {
    try {
      const storedMoods = await AsyncStorage.getItem('moods');
      if (storedMoods) {
        setMoods(JSON.parse(storedMoods));
      }
    } catch (error) {
      console.error('Failed to load moods', error);
    }
  };

  const renderMoodItem = ({ item }) => (
    <TouchableOpacity style={styles.moodItem}>
      <Text style={styles.moodEmoji}>{item.mood}</Text>
      <View style={styles.moodDetails}>
        <Text style={styles.dateText}>{item.date}</Text>
        {item.note && <Text style={styles.noteText}>{item.note}</Text>}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={moods}
        renderItem={renderMoodItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No mood entries yet</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFE9EC',
  },
  moodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD1DC',
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#FF4C60',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  moodEmoji: {
    fontSize: 42,
    marginRight: 18,
  },
  moodDetails: {
    flex: 1,
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF4C60',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#333333',
  },
  emptyText: {
    marginTop: 100,
    textAlign: 'center',
    fontSize: 18,
    color: '#999',
  },
});

export default HistoryScreen;
