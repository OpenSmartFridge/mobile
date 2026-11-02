import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  RefreshControl,
} from "react-native";
import React, { useState, useEffect, useCallback } from "react";
import {
  Button,
  IconButton,
  Modal,
  TextInput,
  useTheme,
} from "react-native-paper";
import {
  DatePickerModal,
  registerTranslation,
  de,
} from "react-native-paper-dates";
import { useApp } from "../context/AppContext";
import Product from "../components/Product";
import { Camera, CameraView } from "expo-camera";

registerTranslation("de", de);

const ProductPage = () => {
  const theme = useTheme();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(undefined);
  const [productName, setProductName] = useState("");

  const { products, baseURL, getProducts } = useApp();

  const [scanning, setScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const { setBarcode } = useApp();

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      await getProducts();
    };

    loadProducts();
  }, [getProducts]);

  const onConfirmDate = ({ date }) => {
    setShowDatePicker(false);
    setDate(date);
  };

  const addProduct = async () => {
    try {
      let response;
      if (/^\d+$/.test(productName)) {
        response = await fetch(baseURL + "/api/create_product_barcode", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            barcode: productName,
            expire: date,
          }),
        });
      } else {
        response = await fetch(baseURL + "/api/create_product", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: productName,
            expire: date,
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`Hinzufügen fehlgeschlagen: ${response.status}`);
      }

      await getProducts();
      setProductName("");
      setDate(undefined);
    } catch (error) {
      console.error("Produkt konnte nicht hinzugefügt werden:", error);
    }
  };

  const startScanning = () => {
    if (hasPermission === false) {
      console.warn("Keine Kamera-Berechtigung erteilt.");
      return;
    }
    setScanning(true);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  const handleBarcodeScanned = ({ type, data }) => {
    if (!scanning) return;

    setBarcode(data);
    setProductName(data ?? "");
    stopScanning();
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getProducts();
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.heading, { color: theme.colors.onBackground }]}>
        Produkte
      </Text>
      <View style={styles.body}>
        <View style={styles.inputrow}>
          <TextInput
            style={styles.input}
            placeholder="Produkt"
            mode="outlined"
            value={productName}
            onChangeText={setProductName}
          />
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowDatePicker(true)}
          >
            <TextInput
              placeholder="Datum"
              mode="outlined"
              editable={false}
              value={date ? date.toLocaleDateString() : ""}
              right={<TextInput.Icon icon="calendar" />}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.inputmethods}>
          <Button
            mode="contained"
            style={styles.addbutton}
            onPress={addProduct}
          >
            Hinzufügen
          </Button>
          <IconButton icon="barcode" mode="contained" onPress={startScanning} />
        </View>

        <View
          style={[
            styles.verticalline,
            { backgroundColor: theme.colors.onBackground },
          ]}
        />

        <ScrollView
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {products.map((p) => (
            <Product
              key={p.Id}
              style={{ color: theme.colors.onBackground }}
              name={p.Name}
              id={p.Id}
              expire={p.Expire}
              position={p.Position}
            />
          ))}
        </ScrollView>
      </View>

      <DatePickerModal
        locale="de"
        mode="single"
        visible={showDatePicker}
        onDismiss={() => setShowDatePicker(false)}
        date={date}
        onConfirm={onConfirmDate}
      />

      <Modal
        visible={scanning}
        onDismiss={stopScanning}
        contentContainerStyle={styles.scannerModal}
      >
        {hasPermission === null && (
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Kamerazugriff wird angefragt...
          </Text>
        )}
        {hasPermission === false && (
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Kein Zugriff auf die Kamera.
          </Text>
        )}
        {hasPermission && (
          <View style={{ flex: 1 }}>
            <CameraView
              style={styles.camera}
              barcodeScannerSettings={{
                barcodeTypes: ["qr", "ean13", "ean8"],
              }}
              onBarcodeScanned={scanning ? handleBarcodeScanned : undefined}
            />
            <Button
              mode="contained"
              onPress={stopScanning}
              style={styles.closeScanner}
            >
              Abbrechen
            </Button>
          </View>
        )}
      </Modal>
    </View>
  );
};

export default ProductPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  body: {
    flex: 1,
    gap: 12,
  },
  inputrow: {
    flexDirection: "row",
    gap: 12,
  },
  input: {
    flex: 1,
  },
  inputmethods: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  addbutton: {
    flex: 1,
  },
  camera: {
    flex: 1,
    width: "100%",
  },
  scannerModal: {
    flex: 1,
    backgroundColor: "black",
    margin: 0,
    justifyContent: "center",
  },
  closeScanner: {
    margin: 16,
  },
  verticalline: {
    height: 1,
    width: "100%",
  },
});
