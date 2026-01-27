import React, { useContext, useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { UserContext } from "../context/UserContext";
import { formatTimestamp } from "../utils/timestamps";
import { logout } from "../services/authService";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const { userData } = useContext(UserContext);
  const navigation = useNavigation();
  const [emotion, setEmotion] = useState(userData?.lastEmotion || "neutral");

  useEffect(() => {
    setEmotion(userData?.lastEmotion || "neutral");
  }, [userData]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back!</Text>
      <Text style={styles.moodText}>
        Last detected emotion:
        <Text style={styles.emotion}> {emotion} </Text>
      </Text>
      <Text style={styles.notice}>I noticed your mood when you opened the app 💙</Text>
      <Text style={styles.time}>
        Last active: {userData?.lastActive ? formatTimestamp(userData.lastActive) : "-"}
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Chat")}> 
        <Text style={styles.buttonText}>Go to Chat</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.profileBtn} onPress={() => navigation.navigate("Profile")}> 
        <Text style={styles.profileText}>Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}> 
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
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
    marginBottom: 12,
  },
  moodText: {
    fontSize: 18,
    color: "#888",
    marginBottom: 8,
  },
  emotion: {
    fontWeight: "bold",
    color: "#7a4e9b",
    fontSize: 20,
  },
  notice: {
    fontSize: 16,
    color: "#4e7a9b",
    marginBottom: 18,
    textAlign: "center",
  },
  time: {
    fontSize: 14,
    color: "#aaa",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#b2e0c7",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginBottom: 10,
  },
  buttonText: {
    color: "#333",
    fontSize: 18,
    fontWeight: "bold",
  },
  profileBtn: {
    backgroundColor: "#e3d7f7",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  profileText: {
    color: "#7a4e9b",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoutBtn: {
    marginTop: 16,
    padding: 10,
  },
  logoutText: {
    color: "#d9534f",
    fontSize: 15,
  },
});
