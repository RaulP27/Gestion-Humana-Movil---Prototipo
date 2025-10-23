import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function CrearVacanteScreen() {
  const [cargo, setCargo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Crear Vacante</Text>
      <Text style={styles.subtitle}>Registra una nueva vacante disponible en la organización.</Text>

      <TextInput placeholder="Cargo" style={styles.input} value={cargo} onChangeText={setCargo} />
      <TextInput
        placeholder="Descripción del cargo"
        style={[styles.input, { height: 100 }]}
        multiline
        value={descripcion}
        onChangeText={setDescripcion}
      />
      <TextInput placeholder="Salario estimado" style={styles.input} keyboardType="numeric" />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Publicar Vacante</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#f5f5f5', alignItems: 'center', paddingVertical: 60 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 30, textAlign: 'center', width: '85%' },
  input: { width: '80%', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10, marginBottom: 20, backgroundColor: '#fff' },
  button: { backgroundColor: '#005B96', padding: 15, borderRadius: 10, width: '80%', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
