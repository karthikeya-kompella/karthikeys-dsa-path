import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RichTextEditor } from "@/components/RichTextEditor";
import { ExternalLink, Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { KungFuCelebration } from "@/components/KungFuCelebration";
import poTraining from "@/assets/po-training.png";

interface LeetCodeProblem {
  id: string;
  problem_number: number;
  title: string;
  difficulty: string;
  leetcode_url: string;
  tags: string[];
  companies: string[];
  acceptance_rate: number;
  description?: string;
}

interface UserProgress {
  id: string;
  problem_id: string;
  status: string;
  solved_at: string | null;
  notes: string | null;
  solution_code: string | null;
  language: string | null;
  time_complexity: string | null;
  space_complexity: string | null;
}

const LeetCodeProblemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [problem, setProblem] = useState<LeetCodeProblem | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [editingNotes, setEditingNotes] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (user && id) {
      fetchProblemAndProgress();
    }
  }, [user, id]);

  const fetchProblemAndProgress = async () => {
    if (!user || !id) return;

    setLoading(true);
    try {
      const { data: problemData, error: problemError } = await supabase
        .from("leetcode_problems" as any)
        .select("*")
        .eq("id", id)
        .single();

      if (problemError) throw problemError;
      setProblem(problemData as any);

      const { data: progressData, error: progressError } = await supabase
        .from("user_leetcode_progress" as any)
        .select("*")
        .eq("user_id", user.id)
        .eq("problem_id", id)
        .maybeSingle();

      if (progressError && progressError.code !== "PGRST116") throw progressError;
      
      setProgress(progressData as any);
      setNotes((progressData as any)?.notes || "");
    } catch (error: any) {
      toast({
        title: "Error loading problem",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!user || !id) return;

    try {
      if (progress) {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .update({ notes })
          .eq("id", progress.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .insert({
            user_id: user.id,
            problem_id: id,
            status: "not_started",
            notes,
          });

        if (error) throw error;
      }

      toast({
        title: "Notes saved",
        description: "Your notes have been saved successfully.",
      });

      setEditingNotes(false);
      fetchProblemAndProgress();
    } catch (error: any) {
      toast({
        title: "Error saving notes",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const updateProblemStatus = async (status: string) => {
    if (!user || !id) return;

    try {
      if (progress) {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .update({ 
            status,
            solved_at: status === "solved" ? new Date().toISOString() : null
          })
          .eq("id", progress.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .insert({
            user_id: user.id,
            problem_id: id,
            status,
            solved_at: status === "solved" ? new Date().toISOString() : null
          });

        if (error) throw error;
      }

      // Show celebration for solved problems
      if (status === "solved") {
        setShowCelebration(true);
      } else {
        toast({
          title: "Progress updated",
          description: "Your progress has been saved.",
        });
      }

      fetchProblemAndProgress();
    } catch (error: any) {
      toast({
        title: "Error updating progress",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "Hard":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Problem not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <KungFuCelebration show={showCelebration} onComplete={() => setShowCelebration(false)} />
      <Navbar />
      
      <div className="bg-gradient-hero py-12 relative overflow-hidden">
        {/* Decorative Po in corner */}
        <div className="absolute right-8 bottom-0 opacity-20 pointer-events-none hidden md:block">
          <img src={poTraining} alt="" className="w-48 h-48 object-contain" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/leetcode")}
            className="mb-4 text-white hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Problems
          </Button>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-white/90 font-semibold">#{problem.problem_number}</span>
                <Badge className={getDifficultyColor(problem.difficulty)}>
                  {problem.difficulty}
                </Badge>
                {problem.acceptance_rate && (
                  <span className="text-white/70 text-sm">
                    {problem.acceptance_rate}% acceptance
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{problem.title}</h1>
              {problem.tags && problem.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {problem.tags.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="bg-white/10 text-white border-white/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
              {problem.companies && problem.companies.length > 0 && (
                <p className="text-white/70 text-sm mb-4">
                  Asked by: {problem.companies.join(", ")}
                </p>
              )}
            </div>
            <Button
              onClick={() => window.open(problem.leetcode_url, "_blank")}
              className="bg-white text-primary hover:bg-white/90"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open in LeetCode
            </Button>
          </div>
          <div className="flex gap-2 mt-6">
            <Button
              size="sm"
              variant={progress?.status === "solved" ? "default" : "outline"}
              onClick={() => updateProblemStatus("solved")}
              className={progress?.status === "solved" ? "" : "bg-white/10 text-white border-white/20 hover:bg-white/20"}
            >
              Mark as Solved
            </Button>
            <Button
              size="sm"
              variant={progress?.status === "attempted" ? "default" : "outline"}
              onClick={() => updateProblemStatus("attempted")}
              className={progress?.status === "attempted" ? "" : "bg-white/10 text-white border-white/20 hover:bg-white/20"}
            >
              Mark as Attempted
            </Button>
            {progress?.status && progress.status !== "not_started" && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => updateProblemStatus("not_started")}
                className="text-white hover:bg-white/10"
              >
                Reset Status
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="notes" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-1 mb-8">
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="animate-fade-in">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Notes</CardTitle>
                    <CardDescription>
                      Add your notes, solution approach, and code snippets here
                    </CardDescription>
                  </div>
                  {editingNotes ? (
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => {
                        setEditingNotes(false);
                        setNotes(progress?.notes || "");
                      }}>
                        Cancel
                      </Button>
                      <Button onClick={handleSaveNotes}>Save Notes</Button>
                    </div>
                  ) : (
                    <Button onClick={() => setEditingNotes(true)}>
                      Edit Notes
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingNotes || notes ? (
                  <RichTextEditor
                    content={notes}
                    onChange={setNotes}
                    editable={editingNotes}
                  />
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No notes yet. Click "Edit Notes" to add your notes.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LeetCodeProblemDetail;
