import {
  getSecretAsync,
  removeSecretAsync,
  setSecretAsync,
} from "./secureStorage";

const COOKIE_KEY = "sfm_session_cookie";

const CookieManager = {
  async save(cookie) {
    await setSecretAsync(COOKIE_KEY, cookie);
  },

  async get() {
    return getSecretAsync(COOKIE_KEY);
  },

  async clear() {
    await removeSecretAsync(COOKIE_KEY);
  },
};

export default CookieManager;
