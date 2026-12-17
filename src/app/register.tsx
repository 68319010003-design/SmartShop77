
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

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกอีเมลให้ถูกต้อง");
      return;
    }

    if (password.length < 8) {
      Alert.alert("แจ้งเตือน", "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("แจ้งเตือน", "รหัสผ่านไม่ตรงกัน");
      return;
    }

    Alert.alert(
      "สมัครสมาชิกสำเร็จ (Demo)",
      "ตัวอย่างนี้ยังไม่ได้บันทึกบัญชีผู้ใช้จริง",
      [{ text: "ไปหน้า Login", onPress: () => router.replace("/login") }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>SMART<Text style={styles.orange}>SHOP</Text></Text>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>สมัครสมาชิกเพื่อเริ่มช้อปปิ้ง</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="ชื่อ-นามสกุล"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="อีเมล"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="รหัสผ่านอย่างน้อย 8 ตัว"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="ยืนยันรหัสผ่าน"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/login")}
          style={{
            backgroundColor: "#F97316",
            padding: 14,
            borderRadius: 10,
            margin: 15,
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Login / Register
          </Text>
        </TouchableOpacity>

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
  title: { fontSize: 30, fontWeight: "bold", marginTop: 35, color: "#222" },
  subtitle: { color: "#888", marginTop: 8, marginBottom: 25 },
  label: { fontWeight: "bold", marginBottom: 8, color: "#333" },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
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
  back: { textAlign: "center", color: "#777", marginTop: 25 },
});
