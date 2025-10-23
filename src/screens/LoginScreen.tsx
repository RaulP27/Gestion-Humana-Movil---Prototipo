import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/StackNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [cedula, setCedula] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Solo prototipo: simulación
    if (cedula === '123' && password === '123') {
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Error', 'Cédula o contraseña incorrectas');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión Humana</Text>

      <TextInput
        placeholder="Cédula"
        style={styles.input}
        keyboardType="numeric"
        value={cedula}
        onChangeText={setCedula}
      />

      <TextInput
        placeholder="Contraseña"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  input: { width: '80%', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10, marginBottom: 20 },
  button: { backgroundColor: '#005B96', padding: 15, borderRadius: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
