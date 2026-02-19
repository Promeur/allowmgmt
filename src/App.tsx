import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import DocsPage from "@/pages/docs";
import PricingPage from "@/pages/pricing";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import Login from "@/pages/login";
import { UserProvider } from "./context/UserContext";
// import UsersPage from "./pages/UsersPage";

function App() {
  return (
    <UserProvider>
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<DocsPage />} path="/allowance" />
      <Route element={<PricingPage />} path="/pricing" />
      <Route element={<BlogPage />} path="/blog" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<Login />} path="/login" />
      {/* <Route element={<UsersPage />} path="/users" /> */}
    </Routes>
    </UserProvider>
  );
}

export default App;
