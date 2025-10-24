import AsyncStorage from '@react-native-async-storage/async-storage';

const LIKES_KEY = 'likes';
const PASSES_KEY = 'passes';

export const getAllLikes = async (): Promise<string[]> => {
  try {
    const raw = await AsyncStorage.getItem(LIKES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getAllLikes error', e);
    return [];
  }
};

export const getAllPasses = async (): Promise<string[]> => {
  try {
    const raw = await AsyncStorage.getItem(PASSES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getAllPasses error', e);
    return [];
  }
};

const setArray = async (key: string, arr: string[]) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(arr));
  } catch (e) {
    console.error('setArray error', e);
  }
};

export const likeProfile = async (id: string) => {
  const likes = await getAllLikes();
  if (!likes.includes(id)) {
    likes.push(id);
    await setArray(LIKES_KEY, likes);
  }
};

export const passProfile = async (id: string) => {
  const passes = await getAllPasses();
  if (!passes.includes(id)) {
    passes.push(id);
    await setArray(PASSES_KEY, passes);
  }
};

export const clearAll = async () => {
  try {
    await AsyncStorage.removeItem(LIKES_KEY);
    await AsyncStorage.removeItem(PASSES_KEY);
  } catch (e) {
    console.error('clearAll error', e);
  }
};
