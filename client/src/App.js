import React from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Board from "./pages/Board";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar is OUTSIDE Routes, so it stays on screen always */}
        <Navbar />
        {/*Routes COntainer like a switchboard */}
        <Routes>
          {/* path = "/" means the home address
        element = {<Dashboard/>} means "Show Dashboard here"
        */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/board/:id"
            element={
              <ProtectedRoute>
                <Board />
              </ProtectedRoute>
            }
          />

          {/* If Url is /login, show login page*/}
          <Route path="/login" element={<Login />} />

          {/* If Url is /Register, show login page*/}
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
