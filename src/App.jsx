import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/page/landingPage/LandingPage";
import Login from "./components/page/auth/Login";
import SignUp from "./components/page/auth/SignUp";
import Verify from "./components/page/auth/Verify";
import Home from "./components/page/home/Home";
import All from "./components/page/landingPage/All";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/All" element={<All />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Verify" element={<Verify />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
