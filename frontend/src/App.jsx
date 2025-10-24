import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import BuyCredit from "./pages/BuyCredit";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-100 via-purple-50 to-orange-100">
      <Navbar />{" "}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy-credits" element={<BuyCredit />} />
        <Route path="/create-trip" element={<TripPlanner />} />
      </Routes>
    </div>
  );
}

export default App;
