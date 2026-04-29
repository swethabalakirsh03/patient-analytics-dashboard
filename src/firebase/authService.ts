import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase"; // ✅ make sure path is correct

export const loginUser = async (email: string, password: string) => {
  const res = await signInWithEmailAndPassword(auth, email, password);

  return {
    uid: res.user.uid,
    email: res.user.email,
  };
};