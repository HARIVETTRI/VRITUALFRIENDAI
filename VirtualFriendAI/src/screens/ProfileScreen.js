import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { UserContext } from "../context/UserContext";

export default function ProfileScreen() {
  const { userData } = useContext(UserContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.label}>Email:</Text>
      <Text style={styles.value}>{userData?.email}</Text>
      <Text style={styles.label}>Last Active:</Text>
      <Text style={styles.value}>{userData?.lastActive}</Text>
      <Text style={styles.label}>Last Detected Emotion:</Text>
      <Text style={styles.value}>{userData?.lastEmotion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6fa",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#7a4e9b",
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: "#888",
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    color: "#333",
    fontWeight: "bold",
  },
});
