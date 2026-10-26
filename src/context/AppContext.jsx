import { Children, createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [signedIn, setSignedIn] = useState(false);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [barcode, setBarcode] = useState("");
  const [scanning, setScanning] = useState(false);

  return (
    <AppContext.Provider
      value={{
        signedIn,
        setSignedIn,
        products,
        setProducts,
        page,
        setPage,
        barcode,
        setBarcode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
