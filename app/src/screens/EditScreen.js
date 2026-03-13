import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { productAPI } from "../services/api";

export default function EditProductScreen({ route, navigation }) {
  const { product } = route.params;

  const [name, setName] = useState(product.name ?? "");
  const [price, setPrice] = useState(String(product.price ?? ""));
  const [imageUrl, setImageUrl] = useState(product.imageUrl ?? "");
  const [description, setDescription] = useState(product.description ?? "");
  const [error, setError] = useState(null);

  const handleSave = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert("Fejl", "Navn og pris skal udfyldes.");
      return;
    }

    const parsedPrice = Number(price);

    if (isNaN(parsedPrice)) {
      Alert.alert("Fejl", "Pris skal være et tal.");
      return;
    }

    try {
      await productAPI.update(product.id, {
        name: name.trim(),
        price: parsedPrice,
        imageUrl: imageUrl.trim(),
        description: description.trim(),
      });

      setError(null);
      navigation.goBack();
    } catch (e) {
      setError("Kunne ikke redigere produktet.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Rediger produkt</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Navn"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Pris"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Billede URL"
        value={imageUrl}
        onChangeText={setImageUrl}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Beskrivelse"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>Gem ændringer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#66217E",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginBottom: 12,
  },
});