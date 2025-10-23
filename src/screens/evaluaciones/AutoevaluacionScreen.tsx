import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function AutoevaluacionScreen() {
  const [comentarios, setComentarios] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Autoevaluación</Text>
      <Text style={styles.subtitle}>Evalúa tu propio desempeño según los criterios establecidos.</Text>

      <Text style={styles.label}>Cumplimiento de objetivos</Text>
      <TextInput placeholder="Calificación (1 a 5)" style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Trabajo en equipo</Text>
      <TextInput placeholder="Calificación (1 a 5)" style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Responsabilidad</Text>
      <TextInput placeholder="Calificación (1 a 5)" style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Comentarios adicionales</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        multiline
        value={comentarios}
        onChangeText={setComentarios}
        placeholder="Escribe tus observaciones"
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Enviar Autoevaluación</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#f5f5f5', alignItems: 'center', paddingVertical: 60 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 30, textAlign: 'center', width: '85%' },
  label: { alignSelf: 'flex-start', marginLeft: '10%', fontWeight: 'bold', marginBottom: 5 },
  input: { width: '80%', backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10, marginBottom: 20 },
  button: { backgroundColor: '#005B96', padding: 15, borderRadius: 10, width: '80%', alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
