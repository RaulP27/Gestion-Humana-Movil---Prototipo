import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/StackNavigator';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export default function CustomDrawer() {
  const navigation = useNavigation<Navigation>();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [slideAnim] = useState(new Animated.Value(-300));

  const toggleDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: isOpen ? -300 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsOpen(!isOpen);
  };

  const toggleModule = (module: string) => {
    setExpanded(expanded === module ? null : module);
  };

  const navigateTo = (screen: keyof RootStackParamList) => {
    navigation.navigate(screen);
    toggleDrawer();
  };

  return (
    <>
      <TouchableOpacity onPress={toggleDrawer} style={styles.menuButton}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>

      <Animated.View style={[styles.drawer, { left: slideAnim }]}>
        <ScrollView>
          {/* CERTIFICADOS */}
          <TouchableOpacity onPress={() => toggleModule('certificados')}>
            <Text style={styles.moduleTitle}>📄 Certificados y Desprendibles</Text>
          </TouchableOpacity>
          {expanded === 'certificados' && (
            <View style={styles.submenu}>
              <TouchableOpacity onPress={() => navigateTo('SolicitarCertificado')}>
                <Text style={styles.submenuItem}>Solicitar Certificado</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('MisDocumentos')}>
                <Text style={styles.submenuItem}>Mis Documentos</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* SOLICITUDES */}
          <TouchableOpacity onPress={() => toggleModule('solicitudes')}>
            <Text style={styles.moduleTitle}>📬 Solicitudes</Text>
          </TouchableOpacity>
          {expanded === 'solicitudes' && (
            <View style={styles.submenu}>
              <TouchableOpacity onPress={() => navigateTo('CrearSolicitud')}>
                <Text style={styles.submenuItem}>Crear Solicitud</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('MisSolicitudes')}>
                <Text style={styles.submenuItem}>Mis Solicitudes</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('AprobarSolicitudes')}>
                <Text style={styles.submenuItem}>Aprobar Solicitudes</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* EVALUACIONES */}
          <TouchableOpacity onPress={() => toggleModule('evaluaciones')}>
            <Text style={styles.moduleTitle}>📊 Evaluaciones</Text>
          </TouchableOpacity>
          {expanded === 'evaluaciones' && (
            <View style={styles.submenu}>
              <TouchableOpacity onPress={() => navigateTo('Autoevaluacion')}>
                <Text style={styles.submenuItem}>Autoevaluación</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('EvaluarEquipo')}>
                <Text style={styles.submenuItem}>Evaluar Equipo</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('CiclosEvaluacion')}>
                <Text style={styles.submenuItem}>Ciclos</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* VACANTES */}
          <TouchableOpacity onPress={() => toggleModule('vacantes')}>
            <Text style={styles.moduleTitle}>💼 Vacantes</Text>
          </TouchableOpacity>
          {expanded === 'vacantes' && (
            <View style={styles.submenu}>
              <TouchableOpacity onPress={() => navigateTo('CrearVacante')}>
                <Text style={styles.submenuItem}>Crear Vacante</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigateTo('Entrevistas')}>
                <Text style={styles.submenuItem}>Entrevistas</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ADMINISTRACIÓN */}
          <TouchableOpacity onPress={() => navigateTo('Usuarios')}>
            <Text style={styles.moduleTitle}>⚙️ Administración - Usuarios</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  menuButton: { position: 'absolute', top: 40, left: 20, zIndex: 100 },
  menuIcon: { fontSize: 28, color: '#005B96' },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 300,
    backgroundColor: '#fff',
    paddingTop: 80,
    zIndex: 99,
    borderRightWidth: 1,
    borderColor: '#ccc',
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20,
    color: '#005B96',
  },
  submenu: { paddingLeft: 40, paddingBottom: 10 },
  submenuItem: { fontSize: 15, paddingVertical: 5, color: '#333' },
});
