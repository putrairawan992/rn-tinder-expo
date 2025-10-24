import React, { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import Card from './Card';
import { Profile } from '../types';

export default function SwipeDeck({
  profiles,
  onSwipeLeft,
  onSwipeRight,
}: {
  profiles: Profile[];
  onSwipeLeft: (p: Profile) => void;
  onSwipeRight: (p: Profile) => void;
}) {
  const swiperRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <Swiper
        ref={swiperRef}
        cards={profiles}
        renderCard={(card: Profile) => <Card profile={card} />}
        onSwipedLeft={(index) => {
          const p = profiles[index];
          if (p) onSwipeLeft(p);
        }}
        onSwipedRight={(index) => {
          const p = profiles[index];
          if (p) onSwipeRight(p);
        }}
        cardIndex={0}
        backgroundColor={'transparent'}
        stackSize={3}
        stackSeparation={14}
        animateCardOpacity
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', flex: 1, marginTop: 20 }
});
