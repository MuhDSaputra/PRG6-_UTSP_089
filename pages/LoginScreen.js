import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    saveUser();
  }, []);

  const saveUser = async () => {
    try {
      const userData = {
        username: "putra",
        password: "12345",
      };

      await AsyncStorage.setItem("user", JSON.stringify(userData));
    } catch (error) {
      console.log(error);
    }
  };

  const loginData = async () => {
    try {
      const data = await AsyncStorage.getItem("user");

      if (data !== null) {
        const user = JSON.parse(data);

        if (username === user.username && password === user.password) {
          Alert.alert("Success", "Login Berhasil");

          navigation.navigate("Dashboard");
        } else {
          Alert.alert("Error", "Username / Password Salah");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const clearData = () => {
    setUsername("");
    setPassword("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farm Apps 089</Text>

      <View style={styles.line}></View>

      <Text style={styles.label}>Username</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Username"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Password</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.loginButton} onPress={loginData}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearButton} onPress={clearData}>
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    padding: 25,
    justifyContent: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 15,
  },

  line: {
    borderBottomWidth: 1,
    borderBottomColor: "#164863",
    marginBottom: 20,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 10,
    fontSize: 16,
  },

  input: {
    borderWidth: 2,
    borderColor: "#164863",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "white",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  loginButton: {
    backgroundColor: "#BDE3F0",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  clearButton: {
    backgroundColor: "#D9D9D9",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },
});
