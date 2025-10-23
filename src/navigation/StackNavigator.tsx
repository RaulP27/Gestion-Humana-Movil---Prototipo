import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';

// Módulos principales
import CertificadosScreen from '../screens/CertificadosScreen';
import SolicitudesScreen from '../screens/SolicitudesScreen';
import EvaluacionesScreen from '../screens/EvaluacionesScreen';
import VacantesScreen from '../screens/VacantesScreen';
import AdministracionScreen from '../screens/AdministracionScreen';

// Submódulos
import SolicitarCertificadoScreen from '../screens/certificados/SolicitarCertificadoScreen';
import MisDocumentosScreen from '../screens/certificados/MisDocumentosScreen';

import CrearSolicitudScreen from '../screens/solicitudes/CrearSolicitudScreen';
import MisSolicitudesScreen from '../screens/solicitudes/MisSolicitudesScreen';
import AprobarSolicitudesScreen from '../screens/solicitudes/AprobarSolicitudesScreen';

import AutoevaluacionScreen from '../screens/evaluaciones/AutoevaluacionScreen';
import EvaluarEquipoScreen from '../screens/evaluaciones/EvaluarEquipoScreen';
import CiclosEvaluacionScreen from '../screens/evaluaciones/CiclosEvaluacionScreen';

import CrearVacanteScreen from '../screens/vacantes/CrearVacanteScreen';
import EntrevistasScreen from '../screens/vacantes/EntrevistasScreen';

import UsuariosScreen from '../screens/administracion/UsuariosScreen';

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;

  // Módulos
  Certificados: undefined;
  Solicitudes: undefined;
  Evaluaciones: undefined;
  Vacantes: undefined;
  Administracion: undefined;

  // Submódulos
  SolicitarCertificado: undefined;
  MisDocumentos: undefined;

  CrearSolicitud: undefined;
  MisSolicitudes: undefined;
  AprobarSolicitudes: undefined;

  Autoevaluacion: undefined;
  EvaluarEquipo: undefined;
  CiclosEvaluacion: undefined;

  CrearVacante: undefined;
  Entrevistas: undefined;

  Usuarios: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />

      {/* Módulos */}
      <Stack.Screen name="Certificados" component={CertificadosScreen} />
      <Stack.Screen name="Solicitudes" component={SolicitudesScreen} />
      <Stack.Screen name="Evaluaciones" component={EvaluacionesScreen} />
      <Stack.Screen name="Vacantes" component={VacantesScreen} />
      <Stack.Screen name="Administracion" component={AdministracionScreen} />

      {/* Submódulos */}
      <Stack.Screen name="SolicitarCertificado" component={SolicitarCertificadoScreen} />
      <Stack.Screen name="MisDocumentos" component={MisDocumentosScreen} />

      <Stack.Screen name="CrearSolicitud" component={CrearSolicitudScreen} />
      <Stack.Screen name="MisSolicitudes" component={MisSolicitudesScreen} />
      <Stack.Screen name="AprobarSolicitudes" component={AprobarSolicitudesScreen} />

      <Stack.Screen name="Autoevaluacion" component={AutoevaluacionScreen} />
      <Stack.Screen name="EvaluarEquipo" component={EvaluarEquipoScreen} />
      <Stack.Screen name="CiclosEvaluacion" component={CiclosEvaluacionScreen} />

      <Stack.Screen name="CrearVacante" component={CrearVacanteScreen} />
      <Stack.Screen name="Entrevistas" component={EntrevistasScreen} />

      <Stack.Screen name="Usuarios" component={UsuariosScreen} />
    </Stack.Navigator>
  );
}
