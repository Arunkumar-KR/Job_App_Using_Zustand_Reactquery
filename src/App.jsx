import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SavedJobs from "./pages/SavedJobs";
import Login from "./pages/Login";

import FullPageLoader from "./components/FullPageLoader";
import { useAuth } from "./store/useAuth";


const CandidateDashboard = lazy(() => import("./pages/CandidateDashboard"));
const RecruiterDashboard = lazy(() => import("./pages/RecruiterDashboard"));

export default function App() {

  const { role } = useAuth();

  //  STEP 1: Show login first
  if (!role) {
    return <Login />;
  }

  return (
    <BrowserRouter>

      {/*  Show navbar only after login */}
      <Navbar />

      <Suspense fallback={<FullPageLoader />}>

        <Routes>
          <Route path="/" element={<Home role={role} />} />
          <Route path="/saved" element={<SavedJobs />} />

          {role === "candidate" && (
            <Route path="/candidate-dashboard" element={<CandidateDashboard />} />
          )}

          {role === "recruiter" && (
            <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
          )}

        </Routes>

      </Suspense>

    </BrowserRouter>
  );
}
