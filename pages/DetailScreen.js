import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function DetailScreen({ navigation, route }) {
  const item = route.params?.item;

  const [form, setForm] = useState({
    pemilikHewan: "",
    jenisHewan: "",
    beratHewan: "",
    hargaHewan: "",
    kandangHewan: "",
  });

  useEffect(() => {
    if (item) {
      setForm({
        pemilikHewan: item.pemilikHewan,
        jenisHewan: item.jenisHewan,
        beratHewan: item.beratHewan?.toString(),
        hargaHewan: item.hargaHewan?.toString(),
        kandangHewan: item.kandangHewan,
      });
    }
  }, []);

  const handleChange = (name, value) => {
    let updatedForm = {
      ...form,
      [name]: value,
    };

    if (name === "beratHewan") {
      const numericValue = value.replace(/[^0-9]/g, "");

      updatedForm.beratHewan = numericValue;

      const weight = parseInt(numericValue || 0);

      if (updatedForm.jenisHewan === "Sapi") {
        updatedForm.hargaHewan = (weight * 10000).toString();
      } else if (updatedForm.jenisHewan === "Domba") {
        updatedForm.hargaHewan = (weight * 7500).toString();
      } else if (updatedForm.jenisHewan === "Kambing") {
        updatedForm.hargaHewan = (weight * 6000).toString();
      }
       else {
        updatedForm.hargaHewan = "0";
      }
    }

    if (name === "jenisHewan") {
      const weight = parseInt(updatedForm.beratHewan || 0);

      if (value === "Sapi") {
        updatedForm.hargaHewan = (weight * 10000).toString();
      } else if (value === "Domba") {
        updatedForm.hargaHewan = (weight * 7500).toString();
      } else if (value === "Kambing") {
        updatedForm.hargaHewan = (weight * 6000).toString();
      } else {
        updatedForm.hargaHewan = "0";
      }
    }

    setForm(updatedForm);
  };

  const saveData = async () => {
    try {
      await fetch("http://10.1.13.27:8080/api/farms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          beratHewan: parseInt(form.beratHewan),
          hargaHewan: parseInt(form.hargaHewan),
        }),
      });

      Alert.alert("Success", "Data Added");

      navigation.goBack();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteData = async () => {
    try {
      await fetch(`http://10.1.13.27:8080/api/farms/${item.idHewan}`, {
        method: "DELETE",
      });

      Alert.alert("Success", "Data Deleted");

      navigation.goBack();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>⬅</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Farm Apps 089</Text>
      </View>

      <Text style={styles.label}>Pemilik</Text>
      <TextInput
        style={styles.input}
        value={form.pemilikHewan}
        onChangeText={(v) => handleChange("pemilikHewan", v)}
      />

      <Text style={styles.label}>Jenis Hewan</Text>
      <TextInput
        style={styles.input}
        value={form.jenisHewan}
        placeholder="Sapi / Domba / Kambing"
        onChangeText={(v) => handleChange("jenisHewan", v)}
      />

      <Text style={styles.label}>Kandang</Text>
      <TextInput
        style={styles.input}
        value={form.kandangHewan}
        onChangeText={(v) => handleChange("kandangHewan", v)}
      />

      <Text style={styles.label}>Berat</Text>
      <TextInput
        style={styles.input}
        value={form.beratHewan}
        keyboardType="numeric"
        onChangeText={(v) => handleChange("beratHewan", v)}
      />

      <Text style={styles.label}>Harga Rp</Text>
      <TextInput
        style={[styles.input, styles.disabledInput]}
        value={form.hargaHewan}
        editable={false}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.addButton} onPress={saveData}>
          <Text style={styles.buttonText}>+ Add Data</Text>
        </TouchableOpacity>

        {item && (
          <TouchableOpacity style={styles.deleteButton} onPress={deleteData}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  back: {
    fontSize: 28,
    marginRight: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    fontStyle: "italic",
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

  disabledInput: {
    backgroundColor: "#E0E0E0",
    color: "#555",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  addButton: {
    backgroundColor: "#BDE3F0",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});
