import React, { useEffect, useState, useContext, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { UserContext } from "../context/UserContext";
import { db } from "../../firebaseConfig";
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import ChatBubble from "../components/ChatBubble";
import { updateLastActive } from "../services/activityService";
import { checkInactivityAndSendMessage } from "../utils/inactivityChecker";
import { detectEmotionAndInit } from "../services/emotionService";

export default function ChatScreen() {
  const { user, userData } = useContext(UserContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const flatListRef = useRef();

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users", user.uid, "messages"), orderBy("timestamp"));
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    // Only run emotion detection and AI message if there are no messages yet
    (async () => {
      const msgSnap = await collection(db, "users", user.uid, "messages").get();
      if (msgSnap.size === 0) {
        await detectEmotionAndInit();
      }
    })();
    checkInactivityAndSendMessage();
    return () => unsub();
  }, [user]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    await addDoc(collection(db, "users", user.uid, "messages"), {
      sender: "user",
      text: input,
      timestamp: serverTimestamp(),
      system: false,
    });
    setInput("");
    await updateLastActive();
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.header}>
        <Text style={styles.headerText}>VirtualFriendAI</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatBubble
            text={item.text}
            isUser={item.sender === "user"}
            emotion={item.emotion}
          />
        )}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6fa",
  },
  header: {
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: "#e3d7f7",
    alignItems: "center",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 4,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#7a4e9b",
  },
  messages: {
    padding: 16,
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: -1 },
  },
  input: {
    flex: 1,
    backgroundColor: "#f3f6fa",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#e3d7f7",
  },
  sendBtn: {
    backgroundColor: "#7a4e9b",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  sendText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
