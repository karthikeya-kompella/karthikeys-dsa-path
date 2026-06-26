import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AudioProvider } from "@/contexts/AudioContext";
import { KungFuBackground } from "@/components/KungFuBackground";
import { PandaEyes } from "@/components/PandaEyes";
import { ChineseMusicPlayer } from "@/components/ChineseMusicPlayer";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import TopicDetail from "./pages/TopicDetail";
import ProblemDetail from "./pages/ProblemDetail";
import LeetCodeProblems from "./pages/LeetCodeProblems";
import LeetCodeProblemDetail from "./pages/LeetCodeProblemDetail";
import CustomProblemDetail from "./pages/CustomProblemDetail";
import Notes from "./pages/Notes";
import Roadmap from "./pages/Roadmap";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AudioProvider>
        <KungFuBackground />
        <div className="ambient-orbs" aria-hidden="true" />
        <PandaEyes />
        <ChineseMusicPlayer />

        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/topic/:topicId" element={<TopicDetail />} />
              <Route path="/problem/:topicId/:problemId" element={<ProblemDetail />} />
              <Route path="/leetcode" element={<LeetCodeProblems />} />
              <Route path="/leetcode/:id" element={<LeetCodeProblemDetail />} />
              <Route path="/leetcode/custom/:id" element={<CustomProblemDetail />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/notes/:id" element={<Notes />} />
              <Route path="/roadmap" element={<Roadmap />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </AudioProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
