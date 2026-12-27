import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Vibration,
} from "react-native";
import React, { useState } from "react";
import {
  IconButton,
  Modal,
  Portal,
  useTheme,
  Button,
  TextInput,
} from "react-native-paper";
import { useApp } from "../context/AppContext";
import { apiFetch } from "../lib/api";

const Product = (props) => {
  const theme = useTheme();

  const { baseURL, getProducts } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState(props.name);

  const date = new Date(props.expire);

  const deleteProduct = async (id) => {
    await apiFetch(baseURL, "/api/delete_product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    });

    await getProducts();
  };

  const updateProduct = async (id) => {
    await apiFetch(baseURL, "/api/update_product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
        name: newName,
        expire: props.expire,
        position: props.position,
      }),
    });

    setShowModal(false);
    await getProducts();
  };

  const openModal = () => {
    setNewName(props.name);
    setShowModal(true);
  };

  return (
    <>
      <View
        style={[
          styles.taskWrapper,
          { backgroundColor: theme.colors.surfaceVariant },
        ]}
      >
        <TouchableOpacity style={styles.nameWrapper}>
          <Text style={{ color: theme.colors.onSurfaceVariant }}>
            {props.name}
          </Text>
          <Text style={{ color: theme.colors.onSurface }}>
            {date.toLocaleDateString("de-DE")}
          </Text>
        </TouchableOpacity>
        <IconButton
          icon="pencil"
          size={20}
          style={{ margin: 0 }}
          onPress={() => {
            openModal();
            Vibration.vibrate(10);
          }}
        />
        <IconButton
          icon="delete"
          size={20}
          style={{ margin: 0 }}
          onPress={() => {
            deleteProduct(props.id);
            Vibration.vibrate(10);
          }}
        />
      </View>

      <Portal>
        <Modal
          visible={showModal}
          onDismiss={() => setShowModal(false)}
          contentContainerStyle={[
            styles.modal,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <Text style={[styles.modalTitle, { color: theme.colors.onSurface }]}>
            Produkt bearbeiten
          </Text>

          <TextInput
            label="Produktname"
            mode="outlined"
            value={newName}
            onChangeText={setNewName}
            style={styles.input}
            onPress={() => Vibration.vibrate(10)}
          />

          <View style={styles.modalActions}>
            <Button
              onPress={() => {
                setShowModal(false);
                Vibration.vibrate(10);
              }}
            >
              Abbrechen
            </Button>
            <Button
              mode="contained"
              onPress={() => {
                updateProduct(props.id);
                Vibration.vibrate(10);
              }}
            >
              Speichern
            </Button>
          </View>
        </Modal>
      </Portal>
    </>
  );
};

export default Product;

const styles = StyleSheet.create({
  taskWrapper: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    flexDirection: "row",
  },
  nameWrapper: {
    flex: 1,
  },
  modal: {
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    gap: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
});
