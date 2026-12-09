import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

const LoginPage = lazy(() => import("../../features/auth/ui/LoginPage"));
const SignupPage = lazy(() => import("../../features/auth/ui/SignupPage"));
const MembersPage = lazy(() => import("../../features/members/ui/MembersPage"));
const EntitiesPage = lazy(() => import("../../features/entities/ui/EntitiesPage"));
const FeedbackPage = lazy(() => import("../../features/feedback/ui/FeedbackPage"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

export const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MembersPage />} />
        <Route path="/entities" element={<EntitiesPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
);
