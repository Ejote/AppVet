import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, ImageBackground, FlatList, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'; 
import { LightAnimalitos } from '../../themes/light'; 


const { width } = Dimensions.get('window');

const CARD_WIDTH = width - (LightAnimalitos.spacing.large * 2);

export default function BannerCarousel({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);

 
  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  });

  
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  
  const renderItem = ({ item }) => (
    <View style={styles.cardContainer}>
      <ImageBackground 
        source={item.imageSource} 
        style={styles.bannerCard}
        imageStyle={styles.backgroundImageStyle}
      >
        <LinearGradient
          colors={[
            LightAnimalitos.colors.primary,       
            LightAnimalitos.colors.primary,       
            'rgba(0, 144, 211, 0.09)',             
            'rgba(0, 143, 211, 0.0)'              
          ]}
          start={{ x: 0, y: 0 }}                  
          end={{ x: 1, y: 0 }}                    
          style={styles.gradientContainer}
        >
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );

  return (
    <View style={styles.container}>
      
      <FlatList
        data={data}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + 16}        snapToAlignment="center"
        decelerationRate="fast"
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        contentContainerStyle={styles.listContainer}
      />

    
      <View style={styles.pagination}>
        {data.map((_, index) => (
          <View 
            key={index} 
            style={[
              styles.dot, 
              activeIndex === index && styles.activeDot
            ]} 
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: LightAnimalitos.spacing.medium,
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: LightAnimalitos.spacing.large,
  },
  cardContainer: {
    width: CARD_WIDTH,
    marginHorizontal: 8,
  },
  bannerCard: {
    width: '100%',
    height: 160,
    borderRadius: LightAnimalitos.roundness.medium,
    overflow: 'hidden',
    elevation: 4,
  },
  backgroundImageStyle: {
    resizeMode: 'cover',
    position: 'absolute',
    right: 0,
    width: '100%',
  },
  gradientContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  textContainer: {
    width: '60%', 
    paddingLeft: LightAnimalitos.spacing.large,
  },
  title: {
    fontFamily: LightAnimalitos.fonts.titles, 
    fontSize: 26,
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontFamily: LightAnimalitos.fonts.body,
    fontSize: 13,
    color: '#FFFFFF',
    lineHeight: 18,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: LightAnimalitos.spacing.small,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2E8F0', 
    marginHorizontal: 4,
    transition: '0.2s',
  },
  activeDot: {
    width: 24,
    backgroundColor: LightAnimalitos.colors.primary, 
  },
});