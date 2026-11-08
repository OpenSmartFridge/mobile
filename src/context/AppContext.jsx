import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CookieManager from "../lib/cookies";
import { apiFetch } from "../lib/api";
import { he } from "react-native-paper-dates";

const AppContext = createContext();

const BASE_URL_KEY = "sfm_base_url";
const AUTH_TOKEN_KEY = "sfm_auth_token";
const AUTH_CACHE_KEY = "sfm_auth_cache";

const AuthCache = {
  async read() {
    try {
      const raw = await AsyncStorage.getItem(AUTH_CACHE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },
  async write(data) {
    try {
      await AsyncStorage.setItem(AUTH_CACHE_KEY, JSON.stringify(data));
    } catch {}
  },
  async clear() {
    try {
      await AsyncStorage.removeItem(AUTH_CACHE_KEY);
    } catch {}
  },
};

export const AppProvider = ({ children }) => {
  const [signedIn, setSignedInState] = useState(false);
  const [authToken, setAuthTokenState] = useState(null);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [barcode, setBarcode] = useState("");
  const [baseURL, setBaseURLState] = useState("");
  const [loadingBaseURL, setLoadingBaseURL] = useState(true);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [recipes, setRecipes] = useState([]);
  const [user, setUser] = useState("");

  const getProducts = async () => {
    if (loadingAuth || !signedIn || !baseURL) return;

    try {
      const response = await apiFetch(baseURL, "/api/get_products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Fehler beim Laden der Produkte: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data ?? []);
    } catch (error) {
      console.error("Produkte konnten nicht geladen werden:", error);
    }
  };

  const getRecipes = useCallback(async () => {
    if (loadingAuth || !signedIn || !baseURL) return;

    try {
      const response = await apiFetch(baseURL, "/api/get_recipes", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Fehler beim Laden der Rezepte: ${response.status}`);
      }

      const data = await response.json();
      setRecipes(data ?? []);
    } catch (error) {
      console.error("Rezepte konnten nicht geladen werden:", error);
    }
  }, [baseURL, loadingAuth, signedIn]);

  useEffect(() => {
    const loadBaseURL = async () => {
      try {
        const stored = await AsyncStorage.getItem(BASE_URL_KEY);
        if (stored !== null) {
          setBaseURLState(stored);
        }
      } finally {
        setLoadingBaseURL(false);
      }
    };
    loadBaseURL();
  }, []);

  useEffect(() => {
    const loadAuth = async () => {
      const cached = await AuthCache.read();
      if (cached?.signedIn) {
        setSignedInState(true);
        setLoadingAuth(false);
      }
      try {
        const cookie = await CookieManager.get();

        if (cookie) {
          const response = await apiFetch(baseURL, "/api/me");

          if (response.ok) {
            const data = await response.json();
            const userId = Number(data?.user?.id);

            if (userId !== 0) {
              setSignedInState(true);
              await AuthCache.write({ signedIn: true });
            } else {
              await CookieManager.clear();
              await AuthCache.clear();
              setSignedInState(false);
            }
          } else {
            await CookieManager.clear();
            await AuthCache.clear();
            setSignedInState(false);
          }
        } else {
          await AuthCache.clear();
          setSignedInState(false);
        }
      } catch (error) {
        console.error("Chache Error: ", error);
        if (!cached?.signedIn) {
          setSignedInState(false);
        }
      } finally {
        setLoadingAuth(false);
      }
    };

    if (!loadingBaseURL) {
      loadAuth();
    }
  }, [loadingBaseURL, baseURL]);

  const setBaseURL = (url) => {
    setBaseURLState(url);
    AsyncStorage.setItem(BASE_URL_KEY, url);
  };

  const setSignedIn = (value, token = null) => {
    setSignedInState(value);
    if (value && token) {
      setAuthTokenState(token);
      AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
      AuthCache.write({ signedIn: true });
    } else {
      setAuthTokenState(null);
      AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      AuthCache.clear();
    }
  };

  const getUser = async () => {
    try {
      const response = await apiFetch(baseURL, "/api/me", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Fehler: ${response.status}`);
      }

      const data = await response.json();

      setUser(data?.user);
    } catch (error) {
      console.error("Fehler beim Laden der User-Daten:", error);
    }
  };

  useEffect(() => {
    if (!loadingAuth && signedIn && baseURL) {
      getUser();
    }
  }, [loadingAuth, signedIn, baseURL]);

  return (
    <AppContext.Provider
      value={{
        signedIn,
        setSignedIn,
        authToken,
        products,
        setProducts,
        page,
        setPage,
        barcode,
        setBarcode,
        baseURL,
        setBaseURL,
        loadingBaseURL,
        loadingAuth,
        getProducts,
        getRecipes,
        recipes,
        setRecipes,
        user,
        setUser,
        getUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
