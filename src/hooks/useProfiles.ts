import { useEffect, useState, useCallback } from 'react';
import { Profile } from '../types';
import { DUMMY_PROFILES } from '../data/dummyProfiles';
import * as Storage from '../storage/storage';

export function useProfiles() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const likes = await Storage.getAllLikes();
    const passes = await Storage.getAllPasses();
    const filtered = DUMMY_PROFILES.filter(p => !likes.includes(p.id) && !passes.includes(p.id));
    setProfiles(filtered);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const removeTop = () => setProfiles(prev => prev.slice(1));

  return { profiles, loading, removeTop, refresh: load };
}
