import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ConcernMessageCard({ message }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9e6f7",
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  text: {
    color: "#7a4e9b",
    fontSize: 16,
    textAlign: "center",
  },
});
