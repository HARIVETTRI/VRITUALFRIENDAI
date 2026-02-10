import { db } from "../../firebaseConfig";
import { collection, addDoc, serverTimestamp, doc, getDoc } from "firebase/firestore";
import { auth } from "../../firebaseConfig";
import { sendPushNotification } from "../services/notificationService";

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export const checkInactivityAndSendMessage = async () => {
  const user = auth.currentUser;
  if (!user) return;
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return;
  const { lastActive } = snap.data();
  if (!lastActive) return;
  const lastActiveDate = new Date(lastActive);
  if (Date.now() - lastActiveDate.getTime() > THREE_DAYS_MS) {
    await addDoc(collection(db, "users", user.uid, "messages"), {
      sender: "ai",
      text: "Hey, I noticed it's been a while since we last chatted. Just checking in to see how you're doing. 💙",
      timestamp: serverTimestamp(),
      system: true,
    });
    // Prepare push notification (stub)
    await sendPushNotification(user.uid, "We miss you!", "Your Virtual Friend is here for you.");
  }
};
