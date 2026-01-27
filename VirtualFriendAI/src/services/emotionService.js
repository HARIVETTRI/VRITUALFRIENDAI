import { db } from "../../firebaseConfig";
import { doc, updateDoc, setDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth } from "../../firebaseConfig";

const EMOTIONS = ["happy", "sad", "neutral", "stressed"];

function mockDetectEmotion() {
  // Randomly pick an emotion for demo
  return EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)];
}

export const detectEmotionAndInit = async () => {
  const user = auth.currentUser;
  if (!user) return;
  const emotion = mockDetectEmotion();
  const userRef = doc(db, "users", user.uid);
  await updateDoc(userRef, {
    lastEmotion: emotion,
    lastActive: new Date().toISOString(),
  });
  await addDoc(collection(db, "users", user.uid, "emotions"), {
    emotion,
    timestamp: serverTimestamp(),
  });
  // Insert AI's first message in chat
  await addDoc(collection(db, "users", user.uid, "messages"), {
    sender: "ai",
    text: getAIMessageForEmotion(emotion),
    emotion,
    timestamp: serverTimestamp(),
    system: true,
  });
};

export function getAIMessageForEmotion(emotion) {
  switch (emotion) {
    case "happy":
      return "Hey! You seem in great spirits today 😊 Let's make the most of it!";
    case "sad":
      return "Hey, I noticed you might be feeling down. I'm here for you. Want to talk about it? 💙";
    case "stressed":
      return "It looks like things might be a bit much right now. Let's take a deep breath together. I'm here to help you unwind.";
    case "neutral":
    default:
      return "Hi there! How are you feeling today? I'm always here to chat.";
  }
}
