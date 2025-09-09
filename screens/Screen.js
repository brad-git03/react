import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Screen({ route, navigation }) {
  const { studentId, fullName, course, yearLevel } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Student Record Added Successfully!
      </Text>

      <Text style={styles.text}>Student ID: {studentId}</Text>
      <Text style={styles.text}>Full Name: {fullName}</Text>
      <Text style={styles.text}>Course: {course}</Text>
      <Text style={styles.text}>Year Level: {yearLevel}</Text>
      <Text style={styles.text}>Date Added: {route.params.dateAdded}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});
