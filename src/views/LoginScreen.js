import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useLoginController } from '../controllers/LoginController';
import { LightAnimalitos } from '../themes/light'; 

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { handleLogin } = useLoginController(navigation);
 
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        
        
        <View style={styles.logoContainer}>
          <Image 
            source={require('../assets/images/logos/animalitos-b.png')} 
            style={styles.banner} 
          />
        </View>

       
        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor={LightAnimalitos.colors.placeholder}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor={LightAnimalitos.colors.placeholder}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity>
          <Text style={styles.restorePassText}>¿Olvídaste tu contraseña?</Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.loginButton}onPress={() => handleLogin(email, password)}>
          <Text style={styles.loginButtonText}>INICIAR SESIÓN</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: LightAnimalitos.colors.background,
  },
  
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: LightAnimalitos.spacing.large,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  banner: {
    width: 200,
    height: 60,
    resizeMode: 'contain',
  },
  logoTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#000000',
  },
  logoSubtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 5,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: LightAnimalitos.colors.border,
    borderRadius: LightAnimalitos.roundness.medium,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: LightAnimalitos.colors.primary,
    height: 55,
    borderRadius: LightAnimalitos.roundness.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: LightAnimalitos.fonts.titles,
  },
  restorePassText: {
    color: LightAnimalitos.colors.primary,
    fontSize: 12,
    fontFamily: LightAnimalitos.fonts.subtitles,
  },
});