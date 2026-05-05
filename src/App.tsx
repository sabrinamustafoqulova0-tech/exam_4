import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Profile from "./components/Profile";
import Notifications from "./components/Notifications";
import Messaging from "./components/Messaging";
import Jobs from "./components/Jobs";
import Network from "./components/Network";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import Ai from "./components/Ai";
import InfoInformation from "./components/InfoInformation";
import UserInfo from "./components/UserInfo";
import Notification from "./components/Notifications";
import Infojob from "./components/Infojob";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/layout" element={<Layout />}>
            <Route path="/layout" element={<Home />} />
            <Route path="/layout/home/:id" element={<InfoInformation />} />
            <Route path="/layout/user/:id" element={<UserInfo />} />
            <Route path="/layout/network" element={<Network />} />
            <Route path="/layout/jobs" element={<Jobs />}>
              <Route path="/layout/jobs/:id" element={<Infojob />} />
            </Route>
            <Route path="/layout/messaging" element={<Messaging />} />
            <Route path="/layout/notifications" element={<Notification />} />
            <Route path="/layout/ai" element={<Ai />} />
            <Route path="/layout/profile/:id" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
