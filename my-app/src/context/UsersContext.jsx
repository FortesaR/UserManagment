import { createContext, use,useContext, useEffect, useReducer } from "react";
import { initialState, usersReducer } from "./usersReducer";

const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [state, dispatch] = useReducer(usersReducer, initialState);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        if (!cancelled) {
          dispatch({ type: "SET_USERS", payload: data });
          localStorage.setItem("users_cache", JSON.stringify(data));
        }
      } catch (e) {
        const cached = localStorage.getItem("users_cache");
        if (cached) 
          dispatch({ type: "SET_USERS", payload: JSON.parse(cached) });
        dispatch({ type: "ERROR", payload: e.message });
        
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <UsersContext.Provider value={{ state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
}
export function useUsers() {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error("useUsers must be used within UsersProvider");
  return ctx;
}
