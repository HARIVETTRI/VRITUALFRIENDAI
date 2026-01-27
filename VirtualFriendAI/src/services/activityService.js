import { db } from "../../firebaseConfig";
import { doc, updateDoc } from "firebase/firestore";
import { auth } from "../../firebaseConfig";

export const updateLastActive = async () => {
  const user = auth.currentUser;
  if (!user) return;
  const userRef = doc(db, "users", user.uid);
  await updateDoc(userRef, {
    lastActive: new Date().toISOString(),
  });
};
