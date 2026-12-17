
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }

    Alert.alert(
      "Demo Login",
      "หน้าจอนี้ยังไม่ได้เชื่อมต่อระบบบัญชีผู้ใช้"
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>SMART<Text style={styles.orange}>SHOP</Text></Text>

        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>เข้าสู่ระบบเพื่อใช้งาน SmartShop</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="กรอกอีเมลของคุณ"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="กรอกรหัสผ่าน"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <Text style={styles.normalText}>ยังไม่มีบัญชี? </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.link}>สมัครสมาชิก</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => router.replace("/")}>
          <Text style={styles.back}>← กลับหน้า Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flexGrow: 1, justifyContent: "center", padding: 25 },
  logo: { fontSize: 28, fontWeight: "900", textAlign: "center", color: "#222" },
  orange: { color: "#F97316" },
  title: { fontSize: 30, fontWeight: "bold", marginTop: 45, color: "#222" },
  subtitle: { color: "#888", marginTop: 8, marginBottom: 35 },
  label: { fontWeight: "bold", marginBottom: 8, color: "#333" },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#F97316",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: { color: "#FFF", fontSize: 17, fontWeight: "bold" },
  row: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
  normalText: { color: "#777" },
  link: { color: "#F97316", fontWeight: "bold" },
  back: { textAlign: "center", color: "#777", marginTop: 30 },
});
