
import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const [moods, setMoods] = useState([]);
  const [todayMood, setTodayMood] = useState(null);

  useEffect(() => {
    loadMoods();
  }, []);

  const loadMoods = async () => {
    try {
      const storedMoods = await AsyncStorage.getItem('moods');
      if (storedMoods) {
        const parsedMoods = JSON.parse(storedMoods);
        setMoods(parsedMoods);

        const today = new Date().toISOString().split('T')[0];
        const todayEntry = parsedMoods.find(mood => mood.date === today);
        setTodayMood(todayEntry);
      }
    } catch (error) {
      console.error('Failed to load moods', error);
    }
  };

  const renderMoodItem = ({ item }) => (
    <TouchableOpacity style={styles.moodItem}>
      <Text style={styles.moodEmoji}>{item.mood}</Text>
      <View style={styles.moodDetails}>
        <Text>{item.date}</Text>
        {item.note && <Text style={styles.noteText}>{item.note}</Text>}
      </View>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Mood</Text>
      {todayMood ? (
        <View style={styles.todayMood}>
          <Text style={styles.todayMoodEmoji}>{todayMood.mood}</Text>
          {todayMood.note && <Text>Note: {todayMood.note}</Text>}
        </View>
      ) : (
        <Text>No mood logged today</Text>
      )}
<TouchableOpacity style={styles.pinkButton} onPress={() => navigation.navigate('LogMood')}>
  <Text style={styles.pinkButtonText}>Log Today's Mood</Text>
</TouchableOpacity>
      <Text style={styles.title}>Recent Moods</Text>
      <FlatList
        data={moods.slice(0, 5)}
        renderItem={renderMoodItem}
        keyExtractor={item => item.id}
      />
      <View style={styles.bottomButtons}>
<View style={styles.bottomButtons}>
  <TouchableOpacity style={styles.pinkButton} onPress={() => navigation.navigate('History')}>
    <Text style={styles.pinkButtonText}>View History</Text>
  </TouchableOpacity>
  

  <TouchableOpacity style={styles.pinkButton} onPress={() => navigation.navigate('Stats')}>
    <Text style={styles.pinkButtonText}>View Stats</Text>
  </TouchableOpacity>
</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFE9EC',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF4C60',
    textAlign: 'center',
    marginVertical: 20,
  },
  todayMood: {
    alignItems: 'center',
    backgroundColor: '#FFF0F5',
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#FF4C60',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  todayMoodEmoji: {
    fontSize: 64,
    marginBottom: 10,
  },
  moodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD1DC',
    borderRadius: 15,
    padding: 14,
    marginBottom: 10,
  },
  moodEmoji: {
    fontSize: 32,
    marginRight: 15,
  },
  moodDetails: {
    flex: 1,
  },
  noteText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#333',
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 30,
  },
  
bottomButtons: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 30,
  
},

pinkButton: {
  backgroundColor: '#FF4C60',
  paddingVertical: 12,
  paddingHorizontal: 18,
  borderRadius: 10,
  alignItems: 'center',
  minWidth: 130,
},

pinkButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
},

pinkButton: {
  backgroundColor: '#FF4C60',
  paddingVertical: 14,
  paddingHorizontal: 20,
  borderRadius: 10,
  marginTop: 20,
  alignItems: 'center',
  alignSelf: 'center',
  minWidth: 200,
},

pinkButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
},
});
export default HomeScreen;
