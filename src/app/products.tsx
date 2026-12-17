
import React from "react";
import {
  View, Text, Image, ScrollView,
  TouchableOpacity, StyleSheet, Alert
} from "react-native";
import { router } from "expo-router";
import { products } from "./data/products";
import { useCart } from "./context/CartContext";

export default function ProductsScreen() {
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Products</Text>
        <TouchableOpacity onPress={() => router.push("/cart")}>
          <Text style={styles.cart}>🛒 Cart</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.grid}>
        {products.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.price}>
              ฿{item.price.toLocaleString("th-TH")}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                addToCart(item);
                Alert.alert("สำเร็จ", "เพิ่มสินค้าลงตะกร้าแล้ว");
              }}
            >
              <Text style={styles.buttonText}>+ Add to Cart</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8", paddingTop: 55 },
  header: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", paddingHorizontal: 20, marginBottom: 20,
  },
  title: { fontSize: 27, fontWeight: "bold", color: "#222" },
  cart: { fontSize: 16, fontWeight: "bold", color: "#F97316" },
  grid: {
    flexDirection: "row", flexWrap: "wrap",
    justifyContent: "space-between", paddingHorizontal: 15,
    paddingBottom: 30,
  },
  card: {
    width: "48%", backgroundColor: "#FFF",
    borderRadius: 15, padding: 10, marginBottom: 15,
  },
  image: { width: "100%", height: 135, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
  category: { color: "#888", marginTop: 3 },
  price: { fontSize: 17, fontWeight: "bold", color: "#F97316", marginTop: 8 },
  button: {
    backgroundColor: "#222", padding: 11,
    borderRadius: 9, marginTop: 10, alignItems: "center",
  },
  buttonText: { color: "#FFF", fontWeight: "bold" },
});
