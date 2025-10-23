import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function SolicitudesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Solicitudes</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Crear Solicitud</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Mis Solicitudes</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Aprobar (Jefe)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  button: { backgroundColor: '#005B96', padding: 15, borderRadius: 10, marginVertical: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
