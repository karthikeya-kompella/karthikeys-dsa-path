import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ExternalLink, Loader2, CheckCircle, Circle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface LeetCodeProblem {
  id: string;
  problem_number: number;
  title: string;
  difficulty: string;
  leetcode_url: string;
  tags: string[] | null;
  companies: string[] | null;
  acceptance_rate: number | null;
  slug: string;
  description: string | null;
  is_premium: boolean | null;
  created_at: string;
  updated_at: string;
}

interface UserProgress {
  id: string;
  user_id: string;
  problem_id: string;
  status: string;
  solved_at: string | null;
  notes: string | null;
  solution_code: string | null;
  language: string | null;
  time_complexity: string | null;
  space_complexity: string | null;
  created_at: string;
  updated_at: string;
}

const LeetCodeProblems = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [problems, setProblems] = useState<LeetCodeProblem[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDifficulty, setFilterDifficulty] = useState<string>("all");

  useEffect(() => {
    if (user) {
      fetchProblemsAndProgress();
    }
  }, [user]);

  const fetchProblemsAndProgress = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data: problemsData, error: problemsError } = await supabase
        .from("leetcode_problems" as any)
        .select("*")
        .order("problem_number", { ascending: true });

      if (problemsError) throw problemsError;
      setProblems((problemsData as any) || []);

      const { data: progressData, error: progressError } = await supabase
        .from("user_leetcode_progress" as any)
        .select("*")
        .eq("user_id", user.id);

      if (progressError) throw progressError;
      setUserProgress((progressData as any) || []);
    } catch (error: any) {
      toast({
        title: "Error loading problems",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateProblemStatus = async (problemId: string, status: string) => {
    if (!user) return;

    try {
      const existingProgress = userProgress.find(p => p.problem_id === problemId);

      if (existingProgress) {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .update({ 
            status,
            solved_at: status === "solved" ? new Date().toISOString() : null
          })
          .eq("id", existingProgress.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_leetcode_progress" as any)
          .insert({
            user_id: user.id,
            problem_id: problemId,
            status,
            solved_at: status === "solved" ? new Date().toISOString() : null
          });

        if (error) throw error;
      }

      await fetchProblemsAndProgress();
      
      toast({
        title: "Progress updated",
        description: "Your progress has been saved.",
      });
    } catch (error: any) {
      toast({
        title: "Error updating progress",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getProblemStatus = (problemId: string) => {
    const progress = userProgress.find(p => p.problem_id === problemId);
    return progress?.status || "not_started";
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "solved":
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case "attempted":
        return <Clock className="h-5 w-5 text-yellow-400" />;
      default:
        return <Circle className="h-5 w-5 text-gray-400" />;
    }
  };

  const filteredProblems = filterDifficulty === "all" 
    ? problems 
    : problems.filter(p => p.difficulty.toLowerCase() === filterDifficulty);

  const solvedCount = userProgress.filter(p => p.status === "solved").length;
  const progressPercentage = problems.length > 0 ? (solvedCount / problems.length) * 100 : 0;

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">LeetCode Problems</h1>
          <p className="text-xl text-white/90 mb-6">Track your progress across all problems</p>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-semibold">Overall Progress</span>
                <span className="text-white">{solvedCount} / {problems.length} solved</span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="all" className="w-full" onValueChange={setFilterDifficulty}>
          <TabsList className="grid w-full max-w-md grid-cols-4 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="easy">Easy</TabsTrigger>
            <TabsTrigger value="medium">Medium</TabsTrigger>
            <TabsTrigger value="hard">Hard</TabsTrigger>
          </TabsList>

          <TabsContent value={filterDifficulty} className="animate-fade-in">
            {filteredProblems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No problems available yet.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredProblems.map((problem) => {
                  const status = getProblemStatus(problem.id);
                  return (
                    <Card
                      key={problem.id}
                      className="shadow-card hover:shadow-card-hover transition-all duration-300"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              {getStatusIcon(status)}
                              <span className="text-sm font-semibold text-muted-foreground">
                                #{problem.problem_number}
                              </span>
                              <Badge className={getDifficultyColor(problem.difficulty)}>
                                {problem.difficulty}
                              </Badge>
                              {problem.acceptance_rate && (
                                <span className="text-sm text-muted-foreground">
                                  {problem.acceptance_rate}% acceptance
                                </span>
                              )}
                            </div>
                            <CardTitle className="text-xl mb-2">{problem.title}</CardTitle>
                            {problem.tags && problem.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-2">
                                {problem.tags.map((tag, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            {problem.companies && problem.companies.length > 0 && (
                              <CardDescription className="text-xs">
                                Asked by: {problem.companies.join(", ")}
                              </CardDescription>
                            )}
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => window.open(problem.leetcode_url, "_blank")}
                              className="text-primary hover:text-primary/80"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            variant={status === "solved" ? "default" : "outline"}
                            onClick={() => updateProblemStatus(problem.id, "solved")}
                          >
                            Solved
                          </Button>
                          <Button
                            size="sm"
                            variant={status === "attempted" ? "default" : "outline"}
                            onClick={() => updateProblemStatus(problem.id, "attempted")}
                          >
                            Attempted
                          </Button>
                          {status !== "not_started" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateProblemStatus(problem.id, "not_started")}
                            >
                              Reset
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LeetCodeProblems;
