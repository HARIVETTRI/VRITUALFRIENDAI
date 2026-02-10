import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ChatBubble({ text, isUser, emotion }) {
  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.aiBubble,
        emotion && !isUser ? styles[emotion] : null,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    marginVertical: 6,
    maxWidth: "80%",
    borderRadius: 18,
    padding: 14,
    alignSelf: "flex-start",
    backgroundColor: "#f3f6fa",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#b2e0c7",
  },
  aiBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#e3d7f7",
  },
  happy: {
    backgroundColor: "#ffe6a7",
  },
  sad: {
    backgroundColor: "#b3c6fc",
  },
  stressed: {
    backgroundColor: "#ffd6d6",
  },
  neutral: {
    backgroundColor: "#e3d7f7",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});
