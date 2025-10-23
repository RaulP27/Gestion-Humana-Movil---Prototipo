import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const pendientes = [
  { id: '1', empleado: 'Carlos Pérez', tipo: 'Permiso' },
  { id: '2', empleado: 'Ana Torres', tipo: 'Vacaciones' },
];

export default function AprobarSolicitudesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aprobar Solicitudes</Text>

      <FlatList
        data={pendientes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.empleado}</Text>
            <Text style={styles.cardSubtitle}>{item.tipo}</Text>
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'green' }]}>
                <Text style={styles.actionText}>✔</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: 'red' }]}>
                <Text style={styles.actionText}>✖</Text>
              </TouchableOpacity>
            </View>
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
  cardSubtitle: { fontSize: 14, color: '#555', marginBottom: 10 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end' },
  actionButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  actionText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
