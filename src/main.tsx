import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { App } from "./App";
import { DeckPage } from "./pages/DeckPage";
import { HomePage } from "./pages/HomePage";
import { StudyPage } from "./pages/StudyPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AuthProvider } from "./providers/AuthProvider";
import { StudyDataProvider } from "./providers/StudyDataProvider";
import "./styles.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "decks/:deckId", element: <DeckPage /> },
      { path: "decks/:deckId/quiz", element: <StudyPage mode="quiz" /> },
      { path: "decks/:deckId/review", element: <StudyPage mode="review" /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <StudyDataProvider>
        <RouterProvider router={router} />
      </StudyDataProvider>
    </AuthProvider>
  </React.StrictMode>
);
