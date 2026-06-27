import React from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, Image } from 'react-native';
import { LightAnimalitos } from '../../themes/light';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75; 

export default function MembresiaCard({ data }) {
  
  const renderItem = ({ item }) => {
    const brandColor = LightAnimalitos.colors.grid[item.type] || LightAnimalitos.colors.border;

    return (
      <View style={[styles.cardContainer, { borderColor: brandColor }]}>
        
        <View style={styles.topRow}>
          <View style={styles.nameBlock}>
            <Text style={styles.petName} numberOfLines={1}>{item.petName}</Text>
            <Text style={styles.membershipName}>{item.membershipName}</Text>
          </View>
          <Image 
            source={require('../../assets/images/logos/isotipo.png')} 
            style={styles.logoStyle}
          />
        </View>

        <View style={[styles.benefitBadge, { backgroundColor: brandColor }]}>
          <Text style={styles.benefitText} numberOfLines={1}>
            {item.benefitText}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.footerText} numberOfLines={1}>{item.footerText}</Text>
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
  container: { marginVertical: LightAnimalitos.spacing.small },
  listContainer: { paddingHorizontal: LightAnimalitos.spacing.large },
  cardContainer: {
    width: CARD_WIDTH,
    height: 155,
    backgroundColor: LightAnimalitos.colors.background,
    borderWidth: 2,
    borderRadius: LightAnimalitos.roundness.medium,
    marginRight: 16,
    padding: 12,
    justifyContent: 'space-between',
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameBlock: { flex: 1, paddingRight: 8 },
  petName: {
    fontFamily: LightAnimalitos.fonts.subtitles,
    fontSize: 12,
    color: LightAnimalitos.colors.text,
  },
  membershipName: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 16,
    color: '#000000',
    marginTop: 2,
  },
  logoStyle: { width: 40, height: 40, resizeMode: 'contain' },
  
  benefitBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginVertical: 4,
  },
  benefitText: {
    fontFamily: LightAnimalitos.fonts.titles,
    fontSize: 13,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  bottomRow: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 6,
  },
  footerText: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 11,
    color: '#64748B',
  },
});