import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { createClient } from "@supabase/supabase-js";

const firebaseConfig = {
  apiKey: "AIzaSyD7MuMHuzoZBw22jwpyVnFllHKkbwvzuqA",
  authDomain: "functionallogin-218e6.firebaseapp.com",
  projectId: "functionallogin-218e6",
  storageBucket: "functionallogin-218e6.firebasestorage.app",
  messagingSenderId: "10050031446",
  appId: "1:10050031446:web:0c486edb39fecc0c11d0f7",
  measurementId: "G-Q4WKR10S0R"
};

const SUPABASE_URL = "https://gultpzsyszwxcncbjkhb.supabase.co";
const SUPABASE_ANON = "sb_publishable_ZOdAUVjOluQw1Oy-oAscLQ_4rRXXFmK";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export let supabase = null;
try {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
} catch (e) {
  console.warn("Supabase init failed:", e.message);
}

export async function syncUserToSupabase(user) {
  if (!supabase || !user) return;
  try {
    const { error } = await supabase.from("users").upsert({
      uid: user.uid,
      email: user.email,
      display_name: user.displayName,
      photo_url: user.photoURL,
      last_login: new Date().toISOString(),
    }, { onConflict: "uid" });
    if (error) console.warn("Supabase sync error:", error.message);
  } catch (e) {
    console.warn("Supabase sync exception:", e.message);
  }
}
