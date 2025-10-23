import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomDrawer from '../components/CustomDrawer';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <CustomDrawer />
      <Text style={styles.title}>Bienvenido al Sistema de Gestión Humana</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginHorizontal: 40, textAlign: 'center' },
});
