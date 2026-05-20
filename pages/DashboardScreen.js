import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

const DashboardScreen = ({ navigation }) => {
  const [totalHewan, setTotalHewan] = useState(0);
  const [totalAsset, setTotalAsset] = useState(0);
  const [jenisTerbanyak, setJenisTerbanyak] = useState("-");
  const [hargaTermahal, setHargaTermahal] = useState(0);

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData = async () => {
    try {
      const response = await fetch("http://10.1.13.27:8080/api/farms");
      const result = await response.json();

      const data = result.data;

      setTotalHewan(data.length);

      const totalHarga = data.reduce(
        (sum, item) => sum + (item.hargaHewan || 0),
        0,
      );
      setTotalAsset(totalHarga);

      const maxHarga = Math.max(...data.map((item) => item.hargaHewan || 0));
      setHargaTermahal(maxHarga);

      const countJenis = {};

      data.forEach((item) => {
        const jenis = item.jenisHewan;

        countJenis[jenis] = (countJenis[jenis] || 0) + 1;
      });

      let maxJenis = "";
      let maxCount = 0;

      for (let jenis in countJenis) {
        if (countJenis[jenis] > maxCount) {
          maxCount = countJenis[jenis];
          maxJenis = jenis;
        }
      }

      setJenisTerbanyak(maxJenis);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Farm Apps 089</Text>

      <Text style={styles.sectionTitle}>Dashboard</Text>

      <View style={styles.cardContainer}>
        <View style={[styles.card, { backgroundColor: "#51A9FF" }]}>
          <Text style={styles.cardNumber}>{totalHewan} Ekor</Text>
          <Text style={styles.cardText}>Total Hewan</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#FE9276" }]}>
          <Text style={styles.cardNumber}>
            Rp {totalAsset.toLocaleString("id-ID")}
          </Text>
          <Text style={styles.cardText}>Total Asset</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.menuButton, { backgroundColor: "#FE9276" }]}
          onPress={() => navigation.navigate("Sapi")}
        >
          <Text style={styles.buttonText}>{jenisTerbanyak}</Text>
          <Text style={styles.buttonSubText}>Jenis Ternak Terbanyak</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuButton, { backgroundColor: "#51A9FF" }]}
        >
          <Text style={styles.buttonText}>
            Rp {hargaTermahal.toLocaleString("id-ID")}
          </Text>
          <Text style={styles.buttonSubText}>Harga Termahal</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Feature</Text>

      <View style={styles.featureContainer}>
        <TouchableOpacity
          style={styles.featureBox}
          onPress={() => navigation.navigate("Sapi")}
        >
          <View style={styles.iconPlaceholder}>
            <Text>SAPI</Text>
          </View>
          <Text style={styles.featureText}>Sapi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureBox}
          onPress={() => navigation.navigate("Domba")}
        >
          <View style={styles.iconPlaceholder}>
            <Text>DOMBA</Text>
          </View>
          <Text style={styles.featureText}>Domba</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureBox}
          onPress={() => navigation.navigate("Kambing")}
        >
          <View style={styles.iconPlaceholder}>
            <Text>KAMBING</Text>
          </View>
          <Text style={styles.featureText}>Kambing</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Form Data</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("Detail")}
      >
        <Text style={styles.addButtonText}>+ Add Data</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Welcome Putra !</Text>
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
    textDecorationLine: "underline",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },

  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  card: {
    width: "47%",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  cardNumber: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  cardText: {
    color: "#fff",
    marginTop: 5,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  menuButton: {
    width: "47%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonSubText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 5,
  },

  featureContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  featureBox: {
    alignItems: "center",
  },

  iconPlaceholder: {
    width: 70,
    height: 50,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },

  featureText: {
    textDecorationLine: "underline",
  },

  addButton: {
    backgroundColor: "#CAEEFB",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },

  addButtonText: {
    fontWeight: "bold",
  },

  paletteContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  paletteBox: {
    padding: 10,
    borderRadius: 5,
    width: "30%",
    alignItems: "center",
  },

  paletteText: {
    fontSize: 12,
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    marginTop: 30,
    fontStyle: "italic",
    fontSize: 16,
  },
});
