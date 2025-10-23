import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const solicitudes = [
  { id: '1', tipo: 'Vacaciones', estado: 'Aprobada' },
  { id: '2', tipo: 'Permiso', estado: 'Pendiente' },
  { id: '3', tipo: 'Cambio de turno', estado: 'Rechazada' },
];

export default function MisSolicitudesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Solicitudes</Text>
      <FlatList
        data={solicitudes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.tipo}</Text>
            <Text style={[styles.estado, item.estado === 'Aprobada' ? styles.ok : item.estado === 'Pendiente' ? styles.wait : styles.error]}>
              {item.estado}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 80, paddingHorizontal: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between' },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  estado: { fontWeight: 'bold' },
  ok: { color: 'green' },
  wait: { color: 'orange' },
  error: { color: 'red' },
});
