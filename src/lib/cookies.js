import AsyncStorage from "@react-native-async-storage/async-storage";

const COOKIE_KEY = "sfm_session_cookie";

const CookieManager = {
  async save(cookie) {
    await AsyncStorage.setItem(COOKIE_KEY, cookie);
  },

  async get() {
    return await AsyncStorage.getItem(COOKIE_KEY);
  },

  async clear() {
    await AsyncStorage.removeItem(COOKIE_KEY);
  },
};

export default CookieManager;
