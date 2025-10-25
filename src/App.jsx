import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import './App.css';

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id/details" element={<ServiceDetailPage />} />
      </Routes>
    </div>
  );
}
