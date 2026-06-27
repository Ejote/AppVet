import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LightAnimalitos } from '../themes/light';

import Home from '../views/Home';
import PetSelectModal from '../components/Home/PetSelectModal';

const CitasScreen = () => <View style={styles.center}><Text>Calendario de Citas</Text></View>;
const ActionScreenPlaceholder = () => null;
const PagosScreen = () => <View style={styles.center}><Text>Recibos de Pagos</Text></View>;
const PerfilScreen = () => <View style={styles.center}><Text style={styles.titleEmergency}>¿Tienes una emergencia? Llámanos</Text></View>;

const Tab = createBottomTabNavigator();

export default function MainNav() {
 const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: LightAnimalitos.colors.primary,
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
        }}
      >
        <Tab.Screen 
          name="Inicio" 
          component={Home} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Image 
                source={require('../assets/images/icons/home.png')} 
                style={[styles.iconStyle, { tintColor: color }]}
              />
            )
          }}
        />

        <Tab.Screen 
          name="Citas" 
          component={CitasScreen} 
          options={{
            tabBarIcon: ({ color }) => (
              <Image 
                source={require('../assets/images/icons/calendario.png')} 
                style={[styles.iconStyle, { tintColor: color }]}
              />
            )
          }}
        />
        
        <Tab.Screen 
          name="Agendar" 
          component={ActionScreenPlaceholder} 
          options={{
            tabBarLabel: () => null,
            tabBarButton: () => (
              <TouchableOpacity 
                style={styles.centerButton} 
                onPress={() => {
                  console.log("¡Clic desde el botón central!");
                  setModalVisible(true);
                }}
              >
                <Image 
                  source={require('../assets/images/icons/huellita.png')}
                  style={styles.pawIconStyle}
                />
              </TouchableOpacity>
            ),
          }}
        />

        <Tab.Screen 
          name="Pagos" 
          component={PagosScreen} 
          options={{
            tabBarIcon: ({ color }) => (
              <Image 
                source={require('../assets/images/icons/recibo.png')} 
                style={[styles.iconStyle, { tintColor: color }]}
              />
            )
          }}
        />

        <Tab.Screen 
          name="Emergencia" 
          component={PerfilScreen} 
          options={{
            tabBarIcon: ({ color }) => (
              <Image 
                source={require('../assets/images/icons/911.png')} 
                style={[styles.iconStyle, { tintColor: color }]}
              />
            )
          }}
        />
      </Tab.Navigator>

      
      <PetSelectModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF'
  },
  tabBar: {
    height: 70,
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingBottom: 12,
    paddingTop: 8,
    elevation: 10,
  },
  tabBarLabel: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 11,
  },
  iconStyle: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  centerButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: LightAnimalitos.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    top: -16,
    elevation: 5,
  },
  pawIconStyle: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    tintColor: LightAnimalitos.colors.background,
  },
  titleEmergency: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 22,

  }
});