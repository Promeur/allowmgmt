// // import { th } from "framer-motion/client";
// import { 
//     createContext,
//     useState,
//     useContext,
//     ReactNode 
// } from "react";

// export type User = {
//     id: number;
//     username: string;
// };

// type UserContextType = {
//     user: User | null;
//     setUser: (user: User | null) => void;
//     login: (user: User) => void;
//     logout: () => void;
// };

// const UserContext = createContext<UserContextType | undefined>(undefined);

// export function UserProvider({ children }: { children: ReactNode }) {

//     const [user, setUser] = useState<User | null>(null);

//     const login = (userData: User) => {
//         setUser(userData);
//     }

//     const logout = () => {
//         setUser(null);
//     }

//     return (
//         <UserContext.Provider value={{ user, login, logout }}>
//         <UserContext.Provider value={{ user, setUser }}>
//             {children}
//         </UserContext.Provider>
//     );

// }

// export function useUser() {
//     const context = useContext(UserContext);
//     if(!context) {
//         throw new Error("useUser must be used within a UserProvider");
//     }
//     return context;
// }

// import { createContext, useContext, useState } from "react";

// type User = {
//   id: number;
//   username: string;
// };

// type UserContextType = {
//   user: User | null;
//   setUser: (user: User | null) => void;
// };

// const UserContext = createContext<UserContextType | null>(null);

// export function UserProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);

//   return (
//     <UserContext.Provider value={{ user, setUser }}>
//       {children}
//     </UserContext.Provider>
//   );
// }

// export function useUser() {
//   const context = useContext(UserContext);
//   if (!context) {
//     throw new Error("useUser must be used within UserProvider");
//   }
//   return context;
// }

import { createContext, useContext, useState } from "react";

type User = {
  id: number;
  username: string;
};

type UserContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

// export const UserContext = createContext<UserContextType | undefined>(undefined);

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
  const [user, setUser] = useState<User | null>
  (null)
  // ({ 
  //   id: 1, 
  //   username: "test" 
  // })
  ;

  const login = (user: User) => setUser(user);
  const logout = () => setUser(null);//ignore this one atm since setUser has a default value

  return (
    <UserContext.Provider value={{ user, login, logout}}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);

  if (!ctx) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return ctx;
}