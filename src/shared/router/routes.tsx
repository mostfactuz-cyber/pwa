import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/main/main-layout";
import { MainPage } from "../../pages/main/main-page";
import { MedicinePage } from "../../pages/medicine/medicine-page";
import { SugarMeasurementPage } from "../../pages/sugar-measurement/sugar-measurement-page";
import { EatingPage } from "../../pages/eating/eating-page";
import { ActivityPage } from "../../pages/activity/activity-page";
import { MoodPage } from "../../pages/mood/mood-page";
import { ProfilePage } from "../../pages/profile/profile-page";
import { GlucareAIPage } from "../../pages/glucare-ai/glucare-ai";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <MainPage />,
      },
      {
        path: "medicine",
        element: <MedicinePage />,
      },
      {
        path: "sugar-measurement",
        element: <SugarMeasurementPage />,
      },
      {
        path: "eating",
        element: <EatingPage />,
      },
      {
        path: "activity",
        element: <ActivityPage />,
      },
      {
        path: "mood",
        element: <MoodPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "statistics",
        element: <GlucareAIPage />,
      },
    ],
  },
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
