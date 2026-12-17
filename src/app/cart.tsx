
import React from "react";
import {
  View, Text, Image, ScrollView,
  TouchableOpacity, StyleSheet
} from "react-native";
import { router } from "expo-router";
import { useCart } from "./context/CartContext";

export default function CartScreen() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Cart</Text>
        <View style={{ width: 50 }} />
      </View>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>ยังไม่มีสินค้าในตะกร้า</Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.push("/products")}
          >
            <Text style={styles.shopButtonText}>เลือกซื้อสินค้า</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView>
            {cart.map((item) => (
              <View key={item.id} style={styles.item}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.quantity}>
                    จำนวน: {item.quantity}
                  </Text>
                  <Text style={styles.price}>
                    ฿{(item.price * item.quantity).toLocaleString("th-TH")}
                  </Text>
                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Text style={styles.remove}>ลบสินค้า</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>ยอดรวม</Text>
              <Text style={styles.total}>
                ฿{total.toLocaleString("th-TH")}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearCart}
            >
              <Text style={styles.clearText}>ล้างตะกร้า</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8", paddingTop: 55 },
  header: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", paddingHorizontal: 20, marginBottom: 20,
  },
  back: { color: "#F97316", fontSize: 16 },
  title: { fontSize: 25, fontWeight: "bold" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyIcon: { fontSize: 55 },
  emptyTitle: { fontSize: 22, fontWeight: "bold", marginTop: 15 },
  emptyText: { color: "#888", marginTop: 8 },
  shopButton: {
    backgroundColor: "#222", padding: 14,
    borderRadius: 10, marginTop: 20,
  },
  shopButtonText: { color: "#FFF", fontWeight: "bold" },
  item: {
    flexDirection: "row", backgroundColor: "#FFF",
    marginHorizontal: 15, marginBottom: 12,
    padding: 12, borderRadius: 12,
  },
  image: { width: 95, height: 95, borderRadius: 10 },
  info: { flex: 1, marginLeft: 13 },
  name: { fontSize: 17, fontWeight: "bold" },
  quantity: { color: "#777", marginTop: 5 },
  price: { color: "#F97316", fontWeight: "bold", marginTop: 5 },
  remove: { color: "#D33", marginTop: 5 },
  footer: {
    backgroundColor: "#FFF", padding: 20,
    borderTopLeftRadius: 18, borderTopRightRadius: 18,
  },
  totalRow: {
    flexDirection: "row", justifyContent: "space-between",
    marginBottom: 15,
  },
  totalLabel: { fontSize: 18, fontWeight: "bold" },
  total: { fontSize: 20, fontWeight: "bold", color: "#F97316" },
  clearButton: {
    backgroundColor: "#222", padding: 15,
    borderRadius: 10, alignItems: "center",
  },
  clearText: { color: "#FFF", fontWeight: "bold" },
});
