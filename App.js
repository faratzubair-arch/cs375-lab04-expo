import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

const STUDENT_NAME = 'Farat Zubair';
const ROLL_NUMBER = '9441';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.detail}>Name: {STUDENT_NAME}</Text>
        <Text style={styles.detail}>Roll Number: {ROLL_NUMBER}</Text>
        <Text style={{ marginTop: 12, fontSize: 14, color: '#4b5563' }}>
          CS375 - Lab 4 | Added on feature/about-card branch
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
  },
  detail: {
    fontSize: 18,
    marginBottom: 6,
    color: '#374151',
  },
});