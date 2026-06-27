import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, Modal, Pressable } from 'react-native';
import { LightAnimalitos } from '../../themes/light';

export default function PetSelectModal({ visible, onClose }) {
  
  const misMascotasRapidas = [
    { id: '1', name: 'Giacomino', img: require('../../assets/images/home/gato.jpg') },
    { id: '2', name: 'Pimpy', img: require('../../assets/images/home/perro.jpg') },
  ];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View style={styles.modalContent}>
          
          <View style={styles.modalHeaderLine} />
          <Text style={styles.modalTitle}>¿A quién quieres acceder?</Text>

          <View style={styles.avatarRow}>
            {misMascotasRapidas.map((mascota) => (
              <TouchableOpacity 
                key={mascota.id} 
                style={styles.avatarButton}
                onPress={() => {
                  onClose();
                  alert(`Redireccionando al expediente de ${mascota.name}...`);
                }}
              >
                <Image source={mascota.img} style={styles.avatarImage} />
                <Text style={styles.avatarName}>{mascota.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 12,
    alignItems: 'center',
  },
  modalHeaderLine: {
    width: 40,
    height: 4,
    backgroundColor: '#CBD5E1',
    borderRadius: 2,
    marginBottom: 20,
  },
  modalTitle: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 18,
    color: '#000000',
    marginBottom: 24,
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 32,
  },
  avatarButton: { alignItems: 'center', width: 90 },
  avatarImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: LightAnimalitos.colors.primary,
    marginBottom: 8,
  },
  avatarName: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 13,
    color: '#334155',
    textAlign: 'center',
  },
});