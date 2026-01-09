import { useState } from "react";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
  const { login } = useUser();
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    // TEMPORARY – backend later
    login({ id: 1, username });
  };

  return (
    <div className="p-10 max-w-sm mx-auto">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <input
        className="border p-2 w-full mb-4"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <button className="w-full bg-black text-white p-2" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}