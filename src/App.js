import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import AgentsPage from "./pages/AgentsPage";
import ResumeScreeningPage from "./pages/ResumeScreeningPage";
import LinkedInPostGeneratorPage from "./pages/LinkedInPostGeneratorPage";
import NewsletterGeneratorPage from "./pages/NewsletterGeneratorPage";
import JobNotificationPage from "./pages/JobNotificationPage";
import CoverLetterGeneratorPage from "./pages/CoverLetterGeneratorPage";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route
            path="/agents/resume-screening"
            element={<ResumeScreeningPage />}
          />
          <Route
            path="/agents/linkedin-post-generator"
            element={<LinkedInPostGeneratorPage />}
          />
          <Route
            path="/agents/newsletter-generator"
            element={<NewsletterGeneratorPage />}
          />
          <Route
            path="/agents/job-notification"
            element={<JobNotificationPage />}
          />
          <Route
            path="/agents/cover-letter-generator"
            element={<CoverLetterGeneratorPage />}
          />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
