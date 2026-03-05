import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Scanners from "./pages/Scanners.tsx";
import NewScanner from "./pages/NewScanner.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/scanners" element={<Scanners />} />

          <Route path="/new" element={<NewScanner />} />

          <Route path="/scanners" element={<Scanners />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
