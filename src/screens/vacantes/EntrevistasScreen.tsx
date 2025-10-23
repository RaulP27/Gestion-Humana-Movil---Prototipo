import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const entrevistas = [
  { id: '1', candidato: 'Laura Gómez', fecha: '20/02/2025 - 10:00 AM' },
  { id: '2', candidato: 'Miguel López', fecha: '22/02/2025 - 2:30 PM' },
];

export default function EntrevistasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrevistas Programadas</Text>

      <FlatList
        data={entrevistas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.candidato}</Text>
            <Text style={styles.cardDate}>{item.fecha}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Ver Detalle</Text>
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
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15 },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  cardDate: { fontSize: 14, color: '#555', marginBottom: 10 },
  button: { backgroundColor: '#005B96', padding: 10, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
