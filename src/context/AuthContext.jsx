import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  auth, 
  db, 
  isDemoConfig 
} from "../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const MOCK_USER_KEY = "one_delhi_mock_user";

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync auth state
  useEffect(() => {
    if (isDemoConfig()) {
      const stored = localStorage.getItem(MOCK_USER_KEY);
      if (stored) {
        const mockUser = JSON.parse(stored);
        setCurrentUser(mockUser);
        setUserProfile(mockUser);
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        // Fetch user document from Firestore users collection
        try {
          const userDocRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            setUserProfile(docSnap.data());
          } else {
            setUserProfile({ name: user.displayName || user.email.split('@')[0], email: user.email, savedRoutes: [] });
          }
        } catch (err) {
          console.warn("Could not fetch user profile from Firestore:", err);
          setUserProfile({ name: user.email.split('@')[0], email: user.email, savedRoutes: [] });
        }
      } else {
        setCurrentUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Signup function
  const signup = async (name, email, password) => {
    if (isDemoConfig()) {
      const mockUser = {
        uid: "demo_user_" + Date.now(),
        name,
        email,
        savedRoutes: []
      };
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      setUserProfile(mockUser);
      return mockUser;
    }

    // Live Firebase Auth Signup
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Create user document in users/{userId} collection
    const userDocData = {
      name: name,
      email: email,
      createdAt: new Date().toISOString(),
      savedRoutes: []
    };

    await setDoc(doc(db, "users", user.uid), userDocData);
    setUserProfile(userDocData);
    return user;
  };

  // Login function
  const login = async (email, password) => {
    if (isDemoConfig()) {
      const mockUser = {
        uid: "demo_user_logged_in",
        name: email.split('@')[0],
        email: email,
        savedRoutes: ["route_yellow_line", "route_dtc_534"]
      };
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      setUserProfile(mockUser);
      return mockUser;
    }

    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;
  };

  // Demo Guest Login helper
  const loginAsGuest = () => {
    const guestUser = {
      uid: "guest_delhi_commuter",
      name: "Delhi Commuter",
      email: "commuter@onedelhi.gov.in",
      isGuest: true,
      savedRoutes: ["route_yellow_line"]
    };
    localStorage.setItem(MOCK_USER_KEY, JSON.stringify(guestUser));
    setCurrentUser(guestUser);
    setUserProfile(guestUser);
  };

  // Logout function
  const logout = async () => {
    if (isDemoConfig()) {
      localStorage.removeItem(MOCK_USER_KEY);
      setCurrentUser(null);
      setUserProfile(null);
      return;
    }

    await firebaseSignOut(auth);
    setCurrentUser(null);
    setUserProfile(null);
  };

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    loginAsGuest,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
