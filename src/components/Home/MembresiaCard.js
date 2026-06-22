import React from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, Image } from 'react-native';
import { LightAnimalitos } from '../../themes/light';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.65;

export default function MembershipCarousel({ data }) {
  
  
  const renderItem = ({ item }) => {
    
    const borderColor = LightAnimalitos.colors.grid[item.type] || LightAnimalitos.colors.border;

    return (
      <View style={[styles.cardContainer, { borderColor: borderColor }]}>
        
        
        <View style={styles.topRow}>
          <Text style={styles.petName} numberOfLines={3}>
            {item.petName}
          </Text>
          <Image 
            source={require('../../assets/images/logos/isotipo.png')}
            style={styles.logoCircle}
          />
        </View>

       
        <View style={styles.membershipTypeContainer}>
          <Text style={styles.membershipTypeText}>
            Membresía {item.membershipName}
          </Text>
        </View>

       
        <View style={styles.bottomRow}>
          <Text style={styles.footerText}>Valido hasta: {item.validUntil}</Text>
          <Text style={styles.footerText}>Folio: {item.folio}</Text>
        </View>

      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + 16}
        snapToAlignment="start"
        decelerationRate="fast"
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: LightAnimalitos.spacing.small,
  },
  listContainer: {
    paddingHorizontal: LightAnimalitos.spacing.large,
  },
  cardContainer: {
    width: CARD_WIDTH,
    height: 170,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderRadius: LightAnimalitos.roundness.medium,
    marginRight: 16,
    padding: LightAnimalitos.spacing.medium,
    justifyContent: 'space-between',
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  petName: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 16,
    color: '#000000',
    flex: 1,
    paddingRight: 10,
    lineHeight: 20,
  },
  logoCircle: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  membershipTypeContainer: {
    alignItems: 'flex-end',
    width: '100%',
  },
  membershipTypeText: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 16,
    color: '#000000',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 12,
    color: '#333333',
  },
});