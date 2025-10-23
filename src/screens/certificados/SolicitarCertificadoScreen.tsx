import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function SolicitarCertificadoScreen() {
  const [tipo, setTipo] = useState('');
  const [motivo, setMotivo] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solicitar Certificado</Text>
      <Text style={styles.subtitle}>Complete la siguiente información para generar un certificado laboral.</Text>

      <TextInput
        placeholder="Tipo de certificado (Laboral, Ingresos, etc.)"
        style={styles.input}
        value={tipo}
        onChangeText={setTipo}
      />
      <TextInput
        placeholder="Motivo de la solicitud"
        style={[styles.input, { height: 100 }]}
        multiline
        value={motivo}
        onChangeText={setMotivo}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Enviar solicitud</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', paddingTop: 100 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 30, textAlign: 'center', width: '80%' },
  input: { width: '80%', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10, marginBottom: 20, backgroundColor: '#fff' },
  button: { backgroundColor: '#005B96', padding: 15, borderRadius: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
