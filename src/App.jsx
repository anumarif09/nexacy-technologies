import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white overflow-x-hidden">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}