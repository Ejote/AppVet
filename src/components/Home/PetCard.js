import React from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, Image } from 'react-native';
import { LightAnimalitos } from '../../themes/light';

const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.52; 

export default function PetCarousel({ data }) {
  
  const renderItem = ({ item }) => (
    <View style={styles.cardContainer}>
      
      <Image source={item.imageSource} style={styles.petImage} />

      
      <View style={styles.infoContainer}>
        
        
        <Text style={styles.petName} numberOfLines={3}>
          {item.name}
        </Text>

        
        <View style={styles.detailsGrid}>
          
          
          <View style={styles.gridRow}>
            <Text style={styles.detailText} numberOfLines={1}>{item.breed}</Text>
            <Text style={[styles.detailText, styles.textRight]} numberOfLines={1}>{item.gender}</Text>
          </View>

          
          <View style={styles.gridRow}>
            <Text style={styles.detailText} numberOfLines={1}>{item.age}</Text>
            <Text style={[styles.detailText, styles.textRight]} numberOfLines={1}>{item.weight}</Text>
          </View>

        </View>

      </View>
    </View>
  );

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
    backgroundColor: '#FFFFFF',
    borderRadius: LightAnimalitos.roundness.medium,
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: LightAnimalitos.colors.text,
    overflow: 'hidden',
    elevation: 3,
  },
  petImage: {
    width: '100%',
    height: 130, 
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: LightAnimalitos.spacing.medium,
    flex: 1,
    justifyContent: 'space-between',
  },
  petName: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 16,
    color: '#000000',
    lineHeight: 20,
    marginBottom: 12,
  },
  detailsGrid: {
    marginTop: 'auto',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  detailText: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 11,
    color: LightAnimalitos.colors.textSecondary,
    flex: 1,
  },
  textRight: {
    textAlign: 'right',
  },
});