import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import React, { useState, useEffect } from "react";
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

const TEST_PRODUCTS = [
  { id: "1", name: "Milch", expiryDate: new Date(2026, 10, 2) },
  { id: "2", name: "Eier", expiryDate: new Date(2026, 10, 15) },
  { id: "3", name: "Butter", expiryDate: new Date(2026, 11, 1) },
  { id: "4", name: "Joghurt", expiryDate: new Date(2026, 10, 5) },
  { id: "5", name: "Brot", expiryDate: new Date(2026, 10, 16) },
  { id: "6", name: "Tomaten", expiryDate: new Date(2026, 10, 16) },
  { id: "7", name: "Gurken", expiryDate: new Date(2026, 10, 22) },
  { id: "8", name: "Basilikum", expiryDate: new Date(2026, 10, 30) },
];

const ProductPage = () => {
  const theme = useTheme();

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(undefined);
  const [productName, setProductName] = useState("");

  const { products, setProducts } = useApp();

  const [scanning, setScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const { setBarcode } = useApp();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const onConfirmDate = ({ date }) => {
    setShowDatePicker(false);
    setDate(date);
  };

  const addProduct = () => {
    if (!productName.trim()) return;
    setProducts((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: productName.trim(),
        expiryDate: date,
      },
    ]);
    setProductName("");
    setDate(undefined);
  };

  const addTestProducts = () => {
    setProducts((prev) => [...prev, ...TEST_PRODUCTS]);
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

        <Button mode="outlined" onPress={addTestProducts}>
          Testprodukte hinzufügen
        </Button>

        <ScrollView>
          {products.map((p) => (
            <Product
              key={p.id}
              style={{ color: theme.colors.onBackground }}
              name={p.name}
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
});
