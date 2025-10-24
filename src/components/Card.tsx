import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { Profile } from '../types';

const { width, height } = Dimensions.get('window');

export default function Card({ profile }: { profile: Profile }) {
  if (!profile) return null;
  return (
    <View style={styles.card}>
      <Image source={{ uri: profile.avatar }} style={styles.image} />
      <View style={styles.footer}>
        <Text style={styles.name}>{profile.name}, {profile.age ?? ''}</Text>
        <Text style={styles.bio} numberOfLines={3}>{profile.bio}</Text>
        <Text style={styles.distance}>{profile.distanceKm} km away</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    height: height * 0.72,
    borderRadius: 14,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 3
  },
  image: {
    width: '100%',
    height: '78%',
    resizeMode: 'cover'
  },
  footer: {
    padding: 12
  },
  name: {
    fontSize: 20,
    fontWeight: '700'
  },
  bio: {
    marginTop: 6,
    color: '#444'
  },
  distance: {
    marginTop: 6,
    color: '#888',
    fontSize: 12
  }
});
