import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();
const load = (k, f) => { try { const v = localStorage.getItem(k); return v === null ? f : v; } catch { return f; } };

export function UserProvider({ children }) {
  const [userName, setUserName] = useState(() => {
    const saved = load("userName", "Никита");
    return !saved.trim() || saved === "Nikita" ? "Никита" : saved;
  });
  const [handle] = useState("kolyan");
  const [bio, setBio] = useState(() => load("bio", "-"));
  const [avatar, setAvatar] = useState(() => load("avatar", ""));

  useEffect(() => { try { localStorage.setItem("userName", userName); } catch {} }, [userName]);
  useEffect(() => { try { localStorage.setItem("bio", bio); } catch {} }, [bio]);
  useEffect(() => { try { avatar ? localStorage.setItem("avatar", avatar) : localStorage.removeItem("avatar"); } catch {} }, [avatar]);

  return (
    <UserContext.Provider value={{ userName, setUserName, handle, bio, setBio, avatar, setAvatar }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser должен использоваться внутри UserProvider");
  return ctx;
}