
import { db } from "../../firebaseConfig";
import { doc, updateDoc, setDoc, collection, addDoc, serverTimestamp, getDocs } from "firebase/firestore";

const EMOTIONS = ["happy", "sad", "neutral", "stressed"];

function mockDetectEmotion() {
  // Randomly pick an emotion for demo
  return EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)];
}

export const detectEmotionAndInit = async (uid) => {
  if (!uid) return;
  const userRef = doc(db, "users", uid);
  const convoRef = collection(db, "users", uid, "convo");
  // Only run if no conversation exists
  const convoSnap = await getDocs(convoRef);
  if (!convoSnap.empty) return;
  const emotion = mockDetectEmotion();
  await updateDoc(userRef, {
    lastEmotion: emotion,
    lastActive: new Date().toISOString(),
  });
  await addDoc(collection(db, "users", uid, "emotions"), {
    emotion,
    timestamp: serverTimestamp(),
  });
  // Insert AI's first message in convo subcollection
  await addDoc(convoRef, {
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
