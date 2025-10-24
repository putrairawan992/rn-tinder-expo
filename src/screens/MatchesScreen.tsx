import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { DUMMY_PROFILES } from '../data/dummyProfiles';
import * as Storage from '../storage/storage';
import { Profile } from '../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Matches: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Matches'>;

export default function MatchesScreen({ navigation }: Props) {
  const [liked, setLiked] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const likes = await Storage.getAllLikes();
      const matches = DUMMY_PROFILES.filter(p => likes.includes(p.id));
      setLiked(matches);
      setLoading(false);
    };
    load();
    const unsub = navigation.addListener('focus', load);
    return () => unsub();
  }, [navigation]);

  if (loading) return <View style={styles.center}><Text>Loading...</Text></View>;

  if (!liked.length) return (
    <View style={styles.center}>
      <Text>No liked profiles yet</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
        <Text>Back</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={liked}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.avatar }} style={styles.thumb} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.name}>{item.name}, {item.age}</Text>
              <Text style={styles.bio} numberOfLines={2}>{item.bio}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  thumb: { width: 64, height: 64, borderRadius: 8 },
  name: { fontSize: 16, fontWeight: '600' },
  bio: { color: '#666', marginTop: 4 },
  btn: { marginTop: 16, padding: 12, borderRadius: 8, backgroundColor: '#ddd' }
});
