import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const ciclos = [
  { id: '1', nombre: 'Evaluación Semestral 2024', estado: 'En curso' },
  { id: '2', nombre: 'Evaluación Anual 2023', estado: 'Finalizado' },
];

export default function CiclosEvaluacionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ciclos de Evaluación</Text>

      <FlatList
        data={ciclos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={[styles.estado, item.estado === 'En curso' ? styles.activo : styles.finalizado]}>
              {item.estado}
            </Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Ver Detalles</Text>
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
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  estado: { fontWeight: 'bold', marginBottom: 10 },
  activo: { color: '#005B96' },
  finalizado: { color: 'gray' },
  button: { backgroundColor: '#005B96', padding: 10, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
