import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const moodOptions = ['😊', '😭', '😂', '😨', '😡','🥱'];
const LogMoodScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const saveMood = async () => {
    if (!selectedMood) {
      setError('Please select a mood');
      return;
    }

    try {
      const today = new Date().toISOString().split('T')[0];
      const newEntry = {
        id: Date.now().toString(),
        date: today,
        mood: selectedMood,
        note: note,
      };
      const storedMoods = await AsyncStorage.getItem('moods');
      let moods = storedMoods ? JSON.parse(storedMoods) : [];
      moods = moods.filter(mood => mood.date !== today);
      moods.unshift(newEntry);
      await AsyncStorage.setItem('moods', JSON.stringify(moods));
      navigation.goBack();
    } catch (error) {
      console.error('Failed to save mood', error);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you feeling today?</Text>
      
      <View style={styles.moodOptions}>
        {moodOptions.map((mood, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.moodOption,
              selectedMood === mood && styles.selectedMoodOption,
            ]}
            onPress={() => setSelectedMood(mood)}
          >
            <Text style={styles.moodText}>{mood}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <Text style={styles.label}>Add a note (optional):</Text>
      <TextInput
        style={styles.input}
        multiline
        numberOfLines={4}
        value={note}
        onChangeText={setNote}
        placeholder="Why are you feeling this way?"
      />
<TouchableOpacity style={styles.pinkButton} onPress={saveMood}>
  <Text style={styles.pinkButtonText}>Save Mood</Text>
</TouchableOpacity>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF4C60',
    textAlign: 'center',
    marginBottom: 30,
  },
  moodOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 30,
  },
  moodOption: {
    backgroundColor: '#FFD1DC',
    padding: 18,
    borderRadius: 50,
    margin: 10,
  },
  selectedMoodOption: {
    backgroundColor: '#FF4C60',
  },
  moodText: {
    fontSize: 36,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#FF4C60',
  },
  input: {
    borderWidth: 1,
    borderColor: '#FF4C60',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    minHeight: 100,
    backgroundColor: '#FFF',
    marginBottom: 20,
  },
  errorText: {
    color: '#E63946',
    textAlign: 'center',
    marginBottom: 10,
  },
  pinkButton: {
  backgroundColor: '#FF4C60',
  paddingVertical: 14,
  paddingHorizontal: 20,
  borderRadius: 10,
  marginTop: 15,
  alignItems: 'center',
  alignSelf: 'center',
  minWidth: 220,
},

pinkButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
},
});
 export default LogMoodScreen;

