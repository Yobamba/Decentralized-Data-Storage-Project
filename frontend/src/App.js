import "./App.css";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import {
  AppConfig,
  UserSession,
  AuthDetails,
  showConnect,
} from "@stacks/connect";
import { useState, useEffect } from "react";
import { userSession } from "./auth";

import "bootstrap/dist/css/bootstrap.css";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Users from "./pages/Users";
import Anime from "./pages/Anime";
import Footer from "./components/Footer";
import Animes from "./pages/Animes";
import UserPage from "./pages/UserPage";

function App() {
  const [userData, setUserData] = useState(undefined);

  useEffect(() => {
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setUserData(userData);
      });
    } else if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animes" element={<Animes />} />
          <Route path="/animes/:id" element={<Anime />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserPage />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
