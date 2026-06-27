import React from 'react';
import { ScrollView, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { LightAnimalitos } from '../themes/light';

import HeaderHome from '../components/Home/HeaderHome';
import BannerCarousel from '../components/Home/BannerCarousel';
import MembresiaCard from '../components/Home/MembresiaCard';
import PetCard from '../components/Home/PetCard';
export default function Home() {
  
  const listaBanners = [
    {
      id: '1',
      title: '¡Ponlo Guapo!',
      subtitle: '20% de descuento en Grooming',
      imageSource: require('../assets/images/home/perro2.jpg'),
    },
    {
      id: '2',
      title: '¡Cuídalo!',
      subtitle: 'Campañas de vacunación este mes',
      imageSource: require('../assets/images/home/perro.jpg'),
    },
    {
      id: '3',
      title: 'Membresías',
      subtitle: 'Revisa los beneficios premium de tu mascota',
      imageSource: require('../assets/images/home/perro2.jpg'),
    },
  ];

  const listaMembresias = [
   {
    id: '1',
    petName: 'Giacomino, guardían de las galaxias y el hiperespacio',
    membershipName: 'Grooming Felino',
    type: 'grooming',
    benefitText: '1 Estética Gratis disponible',
    footerText: 'Corte de uñas + baño premium',
  },
  {
    id: '2',
    petName: 'Pimpy',
    membershipName: 'Estudios Clínicos',
    type: 'citas',
    benefitText: '1 Checkup anual activo',
    footerText: 'Descuento del 15% en laboratorio',
  },
  {
    id: '3',
    petName: 'Pimpy',
    membershipName: 'Plan Dental',
    type: 'estudios',
    benefitText: 'Limpieza dental al 50%',
    footerText: 'Vence en: 08/27',
  },
  ];

  const listaMascotas = [
   {
    id: '1',
    name: 'Giacomino, guardían de las galaxias y el hiperespacio',
    breed: 'Gato Doméstico',
    statusLabel: 'Resultados clínicos',
    statusValue: 'Análisis listos',
    statusColor: LightAnimalitos.colors.grid.estudios,
    statusType: 'success',
    imageSource: require('../assets/images/home/gato.jpg'),
  },
  {
    id: '2',
    name: 'Pimpy',
    breed: 'Golden Retriever',
    statusLabel: 'Próxima cita',
    statusValue: 'Mañana, 10:00 AM',
    statusColor: LightAnimalitos.colors.primary,
    statusType: 'info',
    imageSource: require('../assets/images/home/perro.jpg'),
  },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}>
        
        <HeaderHome />

        <BannerCarousel data={listaBanners} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tus mascotas</Text>
          <Text style={styles.seeMoreText}>Ver más</Text>
        </View>
        <PetCard data={listaMascotas} />
        
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tus membresías</Text>
          <Text style={styles.seeMoreText}>Ver más</Text>
        </View>
        <MembresiaCard data={listaMembresias} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 110, 
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: LightAnimalitos.spacing.large,
    marginTop: LightAnimalitos.spacing.medium,
  },
  sectionTitle: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 18,
    color: '#000000',
  },
  seeMoreText: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 14,
    color: LightAnimalitos.colors.primary,
  },
});