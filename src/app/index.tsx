
import React, { useState } from "react";
import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import { useCart } from "./context/CartContext";


const products = [
  {
    id: "1",
    name: "AirPods Pro",
    price: 7490,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 3290,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: "3",
    name: "Modern Bag",
    price: 1590,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
  },
  {
    id: "4",
    name: "Sneakers",
    price: 2490,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Accessories",
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [search, setSearch] = useState("");

  const { cart, addToCart } = useCart();

  const filteredProducts = products.filter((item) => {
    const matchCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <View style={styles.container}>
  

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>SmartShop.</Text>
            <Text style={styles.subtitle}>
              SHOP SMART, LIVE BETTER
            </Text>
          </View>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => router.push("/cart")}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            <View style={styles.cartBadge}>
              <Text style={styles.badgeText}>
                {cart.reduce((count, item) => count + item.quantity, 0)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* GREETING */}
        <View style={styles.greeting}>
          <Text style={styles.welcome}>Discover</Text>
          <Text style={styles.heading}>
            Find your favorite products.
          </Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* BANNER */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>
              SPECIAL OFFER
            </Text>
            <Text style={styles.bannerTitle}>
              Up to 30% OFF
            </Text>
            <Text style={styles.bannerDescription}>
              Discover amazing deals today.
            </Text>
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() =>
                Alert.alert("SmartShop", "Welcome to SmartShop!")
              }
            >
              <Text style={styles.shopButtonText}>
                Shop Now →
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerEmoji}>🛍️</Text>
        </View>

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[styles.navigationButton, styles.productsButton]}
            onPress={() => router.push("/products")}
          >
            <Text style={styles.navigationButtonText}>
              ดูสินค้าทั้งหมด
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navigationButton, styles.cartNavigationButton]}
            onPress={() => router.push("/cart")}
          >
            <Text style={styles.navigationButtonText}>
              🛒 เปิดตะกร้าสินค้า
            </Text>
          </TouchableOpacity>
        </View>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Categories
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* PRODUCTS */}
        <View style={styles.productHeader}>
          <Text style={styles.sectionTitle}>
            Popular Products
          </Text>
          <Text style={styles.productCount}>
            {filteredProducts.length} Products
          </Text>
        </View>

        <View style={styles.productGrid}>
          {filteredProducts.map((item) => (
            <View style={styles.productCard} key={item.id}>
              <Image
                source={{ uri: item.image }}
                style={styles.productImage}
              />

              <Text style={styles.productCategory}>
                {item.category}
              </Text>

              <Text style={styles.productName}>
                {item.name}
              </Text>

              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>
                  ฿{item.price.toLocaleString("th-TH")}
                </Text>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => {
                    addToCart(item);
                    Alert.alert("SmartShop", "เพิ่มสินค้าลงตะกร้าแล้ว");
                  }}
                >
                  <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <Text style={styles.emptyText}>
            No products found.
          </Text>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            SmartShop © 2026
          </Text>
          <Text style={styles.footerSub}>
            Your modern shopping experience.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 45,
  },
  header: {
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 27,
    fontWeight: "900",
    color: "#171717",
  },
  subtitle: {
    fontSize: 9,
    letterSpacing: 2,
    color: "#999999",
    marginTop: 3,
  },
  cartButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  cartIcon: {
    fontSize: 20,
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF6847",
    borderRadius: 10,
    minWidth: 19,
    height: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  greeting: {
    paddingHorizontal: 22,
    marginTop: 35,
  },
  welcome: {
    fontSize: 32,
    fontWeight: "800",
    color: "#171717",
  },
  heading: {
    color: "#888888",
    fontSize: 14,
    marginTop: 5,
  },
  searchBox: {
    marginHorizontal: 22,
    marginTop: 23,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#F5F5F5",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  searchIcon: {
    fontSize: 27,
    color: "#777777",
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#222222",
  },
  banner: {
    marginHorizontal: 22,
    marginTop: 25,
    borderRadius: 20,
    backgroundColor: "#202020",
    padding: 20,
    minHeight: 175,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerContent: {
    flex: 1,
  },
  bannerLabel: {
    color: "#FF9B7D",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    marginTop: 10,
  },
  bannerDescription: {
    color: "#CCCCCC",
    fontSize: 11,
    marginTop: 5,
  },
  bannerEmoji: {
    fontSize: 48,
    marginLeft: 5,
  },
  navigationButtons: {
    flexDirection: "row",
    marginHorizontal: 22,
    marginTop: 14,
    gap: 10,
  },
  navigationButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  productsButton: {
    backgroundColor: "#FF7657",
  },
  cartNavigationButton: {
    backgroundColor: "#202020",
  },
  navigationButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  shopButton: {
    backgroundColor: "#FF7657",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
    alignSelf: "flex-start",
    marginTop: 15,
  },
  shopButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  sectionHeader: {
    marginTop: 30,
    paddingHorizontal: 22,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#171717",
  },
  categoryList: {
    paddingHorizontal: 22,
    paddingTop: 16,
    gap: 10,
  },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 20,
    backgroundColor: "#F4F4F4",
  },
  categoryActive: {
    backgroundColor: "#202020",
  },
  categoryText: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "600",
  },
  categoryTextActive: {
    color: "#FFFFFF",
  },
  productHeader: {
    marginHorizontal: 22,
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productCount: {
    color: "#999999",
    fontSize: 11,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    marginTop: 18,
  },
  productCard: {
    width: "48%",
    marginBottom: 22,
    backgroundColor: "#FFFFFF",
  },
  productImage: {
    width: "100%",
    height: 155,
    borderRadius: 15,
    backgroundColor: "#F4F4F4",
  },
  productCategory: {
    color: "#999999",
    fontSize: 10,
    marginTop: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222222",
    marginTop: 5,
  },
  productFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "900",
    color: "#171717",
  },
  addButton: {
    width: 33,
    height: 33,
    backgroundColor: "#202020",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 22,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    color: "#999999",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 30,
  },
  footerText: {
    fontWeight: "bold",
    color: "#333333",
  },
  footerSub: {
    fontSize: 11,
    color: "#999999",
    marginTop: 5,
  },
});
