/**
 * App Routes
 * Main routing configuration
 */

import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../features/auth/Login";
import Signup from "../features/auth/Signup";
import LandingPage from "../features/public/LandingPage";
import AboutPage from "../features/public/AboutPage";
import PublicSessionsPage from "../features/public/PublicSessionsPage";
import QuestionnaireExperience from "../features/public/QuestionnaireExperience";
import DashboardLayout from "../components/layout/DashboardLayout";
import PublicLayout from "../components/layout/PublicLayout";
import ProtectedRoute from "../components/shared/ProtectedRoute";
import DoctorHomePage from "../features/doctor/pages/DoctorHomePage";
import DoctorPatientsPage from "../features/doctor/pages/DoctorPatientsPage";
import DoctorSessionsPage from "../features/doctor/pages/DoctorSessionsPage";
import DoctorTreatmentPlansPage from "../features/doctor/DoctorTreatmentPlansPage";
import DoctorReportsPage from "../features/doctor/DoctorReportsPage";
import DoctorAssessmentsPage from "../features/doctor/DoctorAssessmentsPage";
import TherapistHomePage from "../features/therapist/pages/TherapistHomePage";
import TherapistPatientsPage from "../features/therapist/pages/TherapistPatientsPage";
import TherapistSessionsPage from "../features/therapist/pages/TherapistSessionsPage";
import TherapistWeeklyPlansPage from "../features/therapist/TherapistWeeklyPlansPage";
import TherapistSessionNotesPage from "../features/therapist/TherapistSessionNotesPage";
import TherapistStatisticsPage from "../features/therapist/TherapistStatisticsPage";
import ParentHomePage from "../features/parent/pages/ParentHomePage";
import ParentCareRecommendations from "../features/parent/ParentCareRecommendations";
import ParentFeedbackPage from "../features/parent/ParentFeedbackPage";
import ParentNotesPage from "../features/parent/pages/ParentNotesPage";
import ParentRetestPage from "../features/parent/pages/ParentRetestPage";
import ParentSessionsPage from "../features/parent/pages/ParentSessionsPage";
import ParentWeeklyPlanPro from "../features/parent/ParentWeeklyPlanPro";
import ProgressStatistics from "../features/parent/ProgressStatistics";
import ParentResourcesPage from "../features/parent/ParentResourcesPage";
import NotFound from "../features/shared/NotFound";
import Unauthorized from "../features/shared/Unauthorized";
import MessagesPro from "../features/shared/MessagesPro";
import RoleSettingsPage from "../features/shared/RoleSettingsPage";
import RoleProfilePage from "../features/shared/RoleProfilePage";
import SessionCallRoomPage from "../features/shared/SessionCallRoomPage";

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/sessions", element: <PublicSessionsPage /> },
      { path: "/questionnaire", element: <QuestionnaireExperience /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },
  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },

  // DOCTOR ROUTES
  {
    path: "/doctor",
    element: (
      <ProtectedRoute allowedRoles={["doctor"]}>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <DoctorHomePage /> },
      { path: "dashboard", element: <Navigate to="/doctor/home" replace /> },
      { path: "patients", element: <DoctorPatientsPage /> },
      { path: "treatment-plans", element: <DoctorTreatmentPlansPage /> },
      { path: "reports", element: <DoctorReportsPage /> },
      { path: "assessments", element: <DoctorAssessmentsPage /> },
      { path: "sessions", element: <DoctorSessionsPage /> },
      { path: "sessions/live", element: <SessionCallRoomPage /> },
      { path: "messages", element: <MessagesPro /> },
      { path: "settings", element: <RoleSettingsPage /> },
      { path: "profile", element: <RoleProfilePage /> },
    ],
  },

  // THERAPIST ROUTES
  {
    path: "/therapist",
    element: (
      <ProtectedRoute allowedRoles={["therapist"]}>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <TherapistHomePage /> },
      { path: "dashboard", element: <Navigate to="/therapist/home" replace /> },
      { path: "patients", element: <TherapistPatientsPage /> },
      { path: "weekly-plans", element: <TherapistWeeklyPlansPage /> },
      { path: "session-notes", element: <TherapistSessionNotesPage /> },
      { path: "sessions", element: <TherapistSessionsPage /> },
      { path: "sessions/live", element: <SessionCallRoomPage /> },
      { path: "messages", element: <MessagesPro /> },
      { path: "statistics", element: <TherapistStatisticsPage /> },
      { path: "settings", element: <RoleSettingsPage /> },
      { path: "profile", element: <RoleProfilePage /> },
    ],
  },

  // PARENT ROUTES
  {
    path: "/parent",
    element: (
      <ProtectedRoute allowedRoles={["parent"]}>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <ParentHomePage /> },
      { path: "dashboard", element: <Navigate to="/parent/home" replace /> },
      { path: "notes", element: <ParentNotesPage /> },
      { path: "retest", element: <ParentRetestPage /> },
      { path: "care-recommendations", element: <ParentCareRecommendations /> },
      { path: "feedback", element: <ParentFeedbackPage /> },
      { path: "weekly-plan", element: <ParentWeeklyPlanPro /> },
      { path: "sessions", element: <ParentSessionsPage /> },
      { path: "sessions/live", element: <SessionCallRoomPage /> },
      { path: "progress", element: <ProgressStatistics /> },
      { path: "resources", element: <ParentResourcesPage /> },
      { path: "messages", element: <MessagesPro /> },
      { path: "settings", element: <RoleSettingsPage /> },
      { path: "profile", element: <RoleProfilePage /> },
    ],
  },

  // 404 Page
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
