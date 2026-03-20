import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import { AuthProvider } from "./context/AuthContext";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "./routes/ProtectedRoute";
import "./App.css";
import ProfilePage from "./pages/ProfilePage";
import appBg from "./assets/bg.jpg";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div
          className="h-[100dvh] overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${appBg})` }}
        >
          <div className="h-full overflow-hidden bg-black/45">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Register />} />
              <Route
                path="/chat"
                element={
                  <ProtectedRoute>
                    <Chat />
                  </ProtectedRoute>
                }
              />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
