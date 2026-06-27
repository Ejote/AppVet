import React from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, Image } from 'react-native';
import { LightAnimalitos } from '../../themes/light';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.52; 

export default function PetCard({ data }) {
  
  const renderItem = ({ item }) => (
    <View style={styles.cardContainer}>
      <Image source={item.imageSource} style={styles.petImage} />

      <View style={styles.infoContainer}>
        <Text style={styles.petName} >{item.name}</Text>
        <Text style={styles.petBreed}>{item.breed}</Text>

        
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>{item.statusLabel}</Text>
          <View style={[styles.badge, { backgroundColor: item.statusColor + '15' }]}> 
            
            <View style={[styles.dotIndicator, { backgroundColor: item.statusColor }]} />
            <Text style={[styles.statusValue, { color: item.statusColor }]} numberOfLines={1}>
              {item.statusValue}
            </Text>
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
  container: { marginVertical: LightAnimalitos.spacing.small },
  listContainer: { paddingHorizontal: LightAnimalitos.spacing.large },
  cardContainer: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: LightAnimalitos.roundness.medium,
    marginRight: 16,
    borderWidth: 1,
    borderColor: LightAnimalitos.colors.text,
    overflow: 'hidden',
    elevation: 3,
  },
  petImage: { width: '100%', height: 120, resizeMode: 'cover' },
  infoContainer: { padding: 12, flex: 1, justifyContent: 'space-between' },
  petName: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 16,
    color: '#000000',
  },
  petBreed: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 8,
  },
  statusBox: {
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 8,
  },
  statusLabel: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 10,
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  dotIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusValue: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 12,
    flex: 1,
  },
});