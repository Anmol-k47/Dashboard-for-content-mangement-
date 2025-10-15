import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AppLayout from "./components/layout/AppLayout";
import PutTrending from "./components/Trending/PutTrending";
import NotificationForm from "./components/notification/NotificationForm";
import ManageTrending from "./components/Trending/ManageTrending";
import UploadContent from "./components/streamDbs/UploadContent.jsx";
import AddListItemForm from "./components/list_component/AddListItemForm.jsx";
import LoginPage from "./pages/login";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}> 
        <Route index element={<Dashboard />} />
        <Route path="trending/put" element={<PutTrending />} />
        <Route path="trending/manage" element={<ManageTrending />} />
        <Route path="notifications" element={<NotificationForm />} />
        <Route path="content/upload" element={<UploadContent />} />
        <Route path="list/add" element={<AddListItemForm />} />
      </Route>
      <Route path="login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
