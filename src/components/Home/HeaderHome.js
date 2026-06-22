import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { LightAnimalitos } from '../../themes/light'; 

export default function HeaderHome() {
  return (
    <View style={styles.container}>
      
      
      <View style={styles.profileSection}>
        <Image 
          
          source={require('../../assets/images/clientes/martha.png')} 
          style={styles.avatar}
        />
        <View style={styles.textContainer}>
          <Text style={styles.greetingText}>¡Hola!</Text>
          <Text style={styles.userNameText}>Martha López</Text>
        </View>
      </View>

     
      <TouchableOpacity style={styles.notificationButton} activeOpacity={0.7}>
        <Image 
         
          source={require('../../assets/images/icons/bell.png')} 
          style={styles.bellIcon}
        />
       
        <View style={styles.notificationBadge} />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: LightAnimalitos.spacing.xxl,
    paddingHorizontal: LightAnimalitos.spacing.large,
    paddingTop: LightAnimalitos.spacing.medium,
    marginBottom: LightAnimalitos.spacing.small,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    resizeMode: 'cover',
  },
  textContainer: {
    marginLeft: LightAnimalitos.spacing.medium,
  },
  greetingText: {
    fontFamily: LightAnimalitos.fonts.subtitles,
    fontSize: 14,
    color: LightAnimalitos.colors.text,
  },
  userNameText: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 20,
    color: LightAnimalitos.colors.text,
    marginTop: 2,
  },
  notificationButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bellIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: LightAnimalitos.colors.text, 
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: LightAnimalitos.colors.primary,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
});