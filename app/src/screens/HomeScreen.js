import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Image,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { productAPI } from "../services/api";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      const data = await productAPI.getAll();
      setProducts(Array.isArray(data) ? data : []);
      setError(null);
    } catch (e) {
      setError(
        "Kunne ikke hente produkterne. Er dit API startet? (Port: 7797)",
      );
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [fetchProducts]),
  );

  const clearForm = () => {
    setName("");
    setPrice("");
    setImageUrl("");
    setDescription("");
  };

  const addProduct = useCallback(
    async (name, price, imageUrl, description) => {
      try {
        const productDto = {
          name,
          price,
          imageUrl,
          description,
        };

        await productAPI.add(productDto);
        await fetchProducts();
        clearForm();
        setError(null);
      } catch (e) {
        setError(
          "Kunne ikke tilføje produktet. Er dit API startet? (Port: 7797)",
        );
      }
    },
    [fetchProducts],
  );

  const deleteProduct = useCallback(
    async (id) => {
      try {
        await productAPI.remove(id);
        await fetchProducts();
        setError(null);
      } catch (e) {
        setError(
          "Kunne ikke slette produktet. Er dit API startet? (Port: 7797)",
        );
      }
    },
    [fetchProducts],
  );

  const handleSubmit = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert("Fejl", "Navn og pris skal udfyldes.");
      return;
    }

    const parsedPrice = Number(price);

    if (isNaN(parsedPrice)) {
      Alert.alert("Fejl", "Pris skal være et tal.");
      return;
    }

    await addProduct(
      name.trim(),
      parsedPrice,
      imageUrl.trim(),
      description.trim(),
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Produkter</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.form}>
        <Text style={styles.formTitle}>Tilføj produkt</Text>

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

        <TouchableOpacity style={styles.addButton} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Tilføj produkt</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {products.length === 0 ? (
          <Text>Ingen produkter endnu.</Text>
        ) : (
          products.map((product) => (
            <View key={product.id} style={styles.card}>
              <Text style={styles.productName}>{product.name}</Text>
              
              <Text style={styles.productPrice}>{product.price} kr.</Text>

              {product.imageUrl ? (<Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="cover"/>) : null}


              <Text style={styles.productDescription}>{product.description}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    navigation.navigate("EditProduct", { product })
                  }
                >
                  <Text style={styles.buttonText}>Rediger</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteProduct(product.id)}
                >
                  <Text style={styles.buttonText}>Slet</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  form: {
    marginBottom: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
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
  addButton: {
    backgroundColor: "#66217E",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  list: {
    marginTop: 10,
  },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    marginBottom: 14,
  },
  productName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    marginBottom: 6,
  },
  productDescription: {
    fontSize: 14,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    maxHeight: 250,
    minHeight: 350,
    borderRadius: 8,
    marginBottom: 12,
    objectFit: "contain",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#66217E",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#66217E",
    padding: 12,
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
