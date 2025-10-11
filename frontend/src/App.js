import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "./components/ui/sonner";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Propietarios } from "./pages/Propietarios";
import { Proveedores } from "./pages/Proveedores";
import { Gastos } from "./pages/Gastos";
import { Recibos } from "./pages/Recibos";
import { Pagos } from "./pages/Pagos";
import { Banco } from "./pages/Banco";
import { Morosidad } from "./pages/Morosidad";
import { Reportes } from "./pages/Reportes";
import { Configuracion } from "./pages/Configuracion";
import { MisRecibos } from "./pages/MisRecibos";
import { MisPagos } from "./pages/MisPagos";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/propietarios"
            element={
              <ProtectedRoute>
                <Propietarios />
              </ProtectedRoute>
            }
          />
          <Route
            path="/proveedores"
            element={
              <ProtectedRoute>
                <Proveedores />
              </ProtectedRoute>
            }
          />
          <Route
            path="/gastos"
            element={
              <ProtectedRoute>
                <Gastos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recibos"
            element={
              <ProtectedRoute>
                <Recibos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pagos"
            element={
              <ProtectedRoute>
                <Pagos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/banco"
            element={
              <ProtectedRoute>
                <Banco />
              </ProtectedRoute>
            }
          />
          <Route
            path="/morosidad"
            element={
              <ProtectedRoute>
                <Morosidad />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reportes"
            element={
              <ProtectedRoute>
                <Reportes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/configuracion"
            element={
              <ProtectedRoute>
                <Configuracion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mis-recibos"
            element={
              <ProtectedRoute>
                <MisRecibos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mis-pagos"
            element={
              <ProtectedRoute>
                <MisPagos />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}

export default App;
