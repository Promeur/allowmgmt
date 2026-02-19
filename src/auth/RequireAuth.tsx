// import { Navigate } from "react-router-dom";
// import { useUser } from "@/context/UserContext";

// export default function RequireAuth({
//   children,
// }: {
//   children: JSX.Element;
// }) {
//   const { user } = useUser();

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

import { useEffect } from "react";
import { useUser } from "@/context/UserContext";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useUser();

  useEffect(() => {
    if (!user) {
      window.location.href = "/login";
    }
  }, [user]);

  if (!user) return null; // prevent flash

  return <>{children}</>;
}