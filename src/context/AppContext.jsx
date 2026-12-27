import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiFetch } from "../lib/api";
import { he } from "react-native-paper-dates";
import {
  removeSecretAsync,
  setSecretAsync,
} from "../lib/secureStorage";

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
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [registration, setRegistration] = useState(false);

  const setSignedIn = useCallback(async (value, token = null) => {
    if (value) {
      if (token) {
        await setSecretAsync(AUTH_TOKEN_KEY, token);
        setAuthTokenState(token);
      }
      setSignedInState(true);
      AuthCache.write({ signedIn: true });
    } else {
      setAuthTokenState(null);
      setSignedInState(false);
      AuthCache.clear();
      await removeSecretAsync(AUTH_TOKEN_KEY);
    }
  }, []);

  const getProducts = useCallback(async () => {
    if (loadingAuth || !signedIn || !baseURL) return;

    setLoadingProducts(true);
    try {
      const response = await apiFetch(baseURL, "/api/get_products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        await setSignedIn(false);
        return;
      }

      const data = await response.json();
      setProducts(data ?? []);
    } catch (error) {
      console.error("Produkte konnten nicht geladen werden:", error);
    } finally {
      setLoadingProducts(false);
    }
  }, [baseURL, loadingAuth, signedIn, setSignedIn]);

  const getRecipes = useCallback(async () => {
    if (loadingAuth || !signedIn || !baseURL) return;

    setLoadingRecipes(true);
    try {
      const response = await apiFetch(baseURL, "/api/get_recipes", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        await setSignedIn(false);
        return;
      }

      const data = await response.json();
      setRecipes(data ?? []);
    } catch {
    } finally {
      setLoadingRecipes(false);
    }
  }, [baseURL, loadingAuth, signedIn, setSignedIn]);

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
        const response = await apiFetch(baseURL, "/api/me");

        if (response.ok) {
          const data = await response.json();

          if (data?.user) {
            setSignedInState(true);
            await AuthCache.write({ signedIn: true });
          } else {
            await setSignedIn(false);
          }
        } else if (response.status === 401) {
          await setSignedIn(false);
        }
      } catch (error) {
        console.error("Authentifizierung konnte nicht geprüft werden:", error);
        if (!cached?.signedIn) {
          setSignedInState(false);
        }
      } finally {
        setLoadingAuth(false);
      }
    };

    if (loadingBaseURL) return;

    if (!baseURL) {
      setLoadingAuth(false);
      return;
    }

    setLoadingAuth(true);
    loadAuth();
  }, [loadingBaseURL]);

  const setBaseURL = (url) => {
    setBaseURLState(url);
    AsyncStorage.setItem(BASE_URL_KEY, url);
  };

  const getUser = async () => {
    try {
      const response = await apiFetch(baseURL, "/api/me", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        await setSignedIn(false);
        return;
      }

      if (!response.ok) return;

      const data = await response.json();

      if (data?.user) {
        setUser(data.user);
      } else {
        await setSignedIn(false);
      }
    } catch {}
  };

  useEffect(() => {
    if (!loadingAuth && signedIn && baseURL) {
      getProducts();
      getUser();
    }
  }, [loadingAuth, signedIn, baseURL, getProducts]);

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
        loadingProducts,
        loadingRecipes,
        registration,
        setRegistration,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
