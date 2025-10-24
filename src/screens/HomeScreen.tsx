import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useProfiles } from '../hooks/useProfiles';
import SwipeDeck from '../components/SwipeDeck';
import * as Storage from '../storage/storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Matches: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { profiles, loading, removeTop, refresh } = useProfiles();

  const onSwipeLeft = async (p: any) => {
    await Storage.passProfile(p.id);
    removeTop();
  };

  const onSwipeRight = async (p: any) => {
    await Storage.likeProfile(p.id);
    removeTop();
  };

  if (loading) return <View style={styles.center}><Text>Loading...</Text></View>;
  if (!profiles.length) return (
    <View style={styles.center}>
      <Text>No more profiles</Text>
      <TouchableOpacity style={styles.btn} onPress={async () => { await Storage.clearAll(); refresh(); }}>
        <Text>Reset likes/passes (clear local)</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <SwipeDeck profiles={profiles} onSwipeLeft={onSwipeLeft} onSwipeRight={onSwipeRight} />
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onSwipeLeft(profiles[0])} style={styles.badBtn}><Text>Pass</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onSwipeRight(profiles[0])} style={styles.goodBtn}><Text>Like</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Matches')} style={styles.linkBtn}><Text>Matches</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-around', padding: 20 },
  badBtn: { padding: 12, borderRadius: 40, backgroundColor: '#eee' },
  goodBtn: { padding: 12, borderRadius: 40, backgroundColor: '#ffdcdc' },
  linkBtn: { padding: 12, borderRadius: 8, backgroundColor: '#ddd' },
  btn: { marginTop: 16, padding: 12, borderRadius: 8, backgroundColor: '#ddd' }
});
