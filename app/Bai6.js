import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";

const data = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: `Sản phẩm ${i + 1}`,
}));

export default function Bai6() {
  const screenWidth = Dimensions.get("window").width;
  const numColumns = 2; // Cố định 2 cột
  const itemSize = screenWidth / numColumns - 20; 

  const renderItem = ({ item }) => (
    <View style={[styles.box, { width: itemSize, height: itemSize }]}>
      <Text style={styles.text}>{item.name}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={numColumns}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    justifyContent: "center",
  },
  box: {
    backgroundColor: "#90caf9",
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
