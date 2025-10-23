import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AfiliacionesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Afiliaciones y Desprendibles</Text>
      <Text>Pantalla para solicitar y descargar Afiliaciones laborales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
