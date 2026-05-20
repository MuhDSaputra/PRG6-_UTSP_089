import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function SapiScreen({ navigation }) {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const res = await fetch("http://10.1.13.27:8080/api/farms/type/sapi");

      const json = await res.json();

      const sortedData = json.data.sort((a, b) =>
        a.pemilikHewan.localeCompare(b.pemilikHewan),
      );

      console.log("HASIL API:", sortedData);

      setData(sortedData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>⬅</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Farm Apps 089</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.idHewan.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("Detail", { item })}
            >
              <Text style={styles.number}>{index + 1}</Text>

              <View>
                <Text style={styles.name}>{item.pemilikHewan}</Text>
                <Text style={styles.desc}>{item.kandangHewan}</Text>
                <Text style={styles.desc}>Rp {item.hargaHewan}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
  },

  sidebar: {
    width: 80,
    borderRightWidth: 1,
  },

  menu: {
    padding: 15,
    borderBottomWidth: 1,
    alignItems: "center",
  },

  active: {
    backgroundColor: "#2FA7D8",
  },

  activeText: {
    color: "white",
    fontWeight: "bold",
  },

  content: {
    flex: 1,
  },

  back: {
    fontSize: 28,
    marginRight: 20,
  },

  title: {
    fontWeight: "bold",
    fontSize: 18,
    alignSelf: "center",
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    marginBottom: 20,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  number: {
    fontSize: 28,
    fontWeight: "bold",
    marginRight: 15,
  },

  name: {
    fontWeight: "bold",
    textDecorationLine: "underline",
    fontSize: 16,
  },

  desc: {
    color: "gray",
    fontStyle: "italic",
  },

  bottomButton: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  smallButton: {
    backgroundColor: "#BDE3F0",
    padding: 10,
    borderRadius: 8,
    width: 80,
    alignItems: "center",
  },
});
