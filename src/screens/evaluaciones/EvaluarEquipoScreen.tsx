import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function EvaluarEquipoScreen() {
  const [empleado, setEmpleado] = useState('');
  const [comentarios, setComentarios] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Evaluar Equipo</Text>
      <Text style={styles.subtitle}>Selecciona un colaborador y evalúa su desempeño.</Text>

      <TextInput
        placeholder="Nombre del empleado"
        style={styles.input}
        value={empleado}
        onChangeText={setEmpleado}
      />

      <Text style={styles.label}>Cumplimiento de metas</Text>
      <TextInput placeholder="Calificación (1 a 5)" style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Trabajo en equipo</Text>
      <TextInput placeholder="Calificación (1 a 5)" style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Observaciones</Text>
      <TextInput
        placeholder="Comentarios"
        style={[styles.input, { height: 100 }]}
        multiline
        value={comentarios}
        onChangeText={setComentarios}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Guardar Evaluación</Text>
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
