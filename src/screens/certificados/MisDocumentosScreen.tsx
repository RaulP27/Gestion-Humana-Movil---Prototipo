import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const documentos = [
  { id: '1', nombre: 'Certificado Laboral', fecha: '12/02/2025' },
  { id: '2', nombre: 'Certificado de Ingresos', fecha: '15/03/2025' },
];

export default function MisDocumentosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Documentos</Text>

      <FlatList
        data={documentos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={styles.cardDate}>Generado el {item.fecha}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Ver / Descargar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 80, paddingHorizontal: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  cardDate: { fontSize: 13, color: '#666', marginBottom: 10 },
  button: { backgroundColor: '#005B96', padding: 10, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
