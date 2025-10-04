import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Loader2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CodeEditor } from "@/components/CodeEditor";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Problem {
  id: string;
  title: string;
  difficulty: string;
  leetcode_url: string | null;
  description: string | null;
}

interface Topic {
  id: string;
  title: string;
}

interface Solution {
  id?: string;
  code: string;
  language: string;
  time_complexity: string | null;
  space_complexity: string | null;
  notes: string | null;
}

const languages = ["javascript", "python", "java", "cpp", "typescript", "go"];

const NewProblemDetail = () => {
  const { topicId, problemId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [solution, setSolution] = useState<Solution>({
    code: "// Write your solution here\n\n",
    language: "javascript",
    time_complexity: "",
    space_complexity: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user && topicId && problemId) {
      fetchData();
    }
  }, [user, topicId, problemId]);

  const fetchData = async () => {
    if (!user || !topicId || !problemId) return;

    setLoading(true);
    try {
      // Fetch topic
      const { data: topicData, error: topicError } = await supabase
        .from("topics")
        .select("id, title")
        .eq("id", topicId)
        .single();

      if (topicError) throw topicError;
      setTopic(topicData);

      // Fetch problem
      const { data: problemData, error: problemError } = await supabase
        .from("problems")
        .select("*")
        .eq("id", problemId)
        .single();

      if (problemError) throw problemError;
      setProblem(problemData);

      // Fetch solution if exists
      const { data: solutionData, error: solutionError } = await supabase
        .from("solutions")
        .select("*")
        .eq("problem_id", problemId)
        .eq("user_id", user.id)
        .maybeSingle();

      if (solutionData) {
        setSolution({
          id: solutionData.id,
          code: solutionData.code,
          language: solutionData.language,
          time_complexity: solutionData.time_complexity,
          space_complexity: solutionData.space_complexity,
          notes: solutionData.notes,
        });
      }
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

  const handleSaveSolution = async () => {
    if (!user || !problemId) return;

    setSaving(true);
    try {
      if (solution.id) {
        // Update existing solution
        const { error } = await supabase
          .from("solutions")
          .update({
            code: solution.code,
            language: solution.language,
            time_complexity: solution.time_complexity || null,
            space_complexity: solution.space_complexity || null,
            notes: solution.notes || null,
          })
          .eq("id", solution.id);

        if (error) throw error;
      } else {
        // Create new solution
        const { data, error } = await supabase
          .from("solutions")
          .insert({
            problem_id: problemId,
            user_id: user.id,
            code: solution.code,
            language: solution.language,
            time_complexity: solution.time_complexity || null,
            space_complexity: solution.space_complexity || null,
            notes: solution.notes || null,
          })
          .select()
          .single();

        if (error) throw error;
        if (data) {
          setSolution({ ...solution, id: data.id });
        }
      }

      toast({
        title: "Solution saved!",
        description: "Your solution has been saved successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving solution",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !topic || !problem) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate(`/topic/${topicId}`)}
            className="mb-6 text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {topic.title}
          </Button>
          <div className="flex items-center gap-4 mb-4">
            <Badge className={getDifficultyColor(problem.difficulty)}>
              {problem.difficulty}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{problem.title}</h1>
          </div>
          {problem.description && (
            <p className="text-white/90 mb-4">{problem.description}</p>
          )}
          {problem.leetcode_url && (
            <Button
              variant="outline"
              onClick={() => window.open(problem.leetcode_url!, "_blank")}
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              View on LeetCode
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Your Solution</CardTitle>
                  <CardDescription>Write and save your solution code</CardDescription>
                </div>
                <Select
                  value={solution.language}
                  onValueChange={(value) => setSolution({ ...solution, language: value })}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang} value={lang}>
                        {lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent>
                <CodeEditor
                  value={solution.code}
                  onChange={(value) => setSolution({ ...solution, code: value || "" })}
                  language={solution.language}
                  height="500px"
                />
                <Button onClick={handleSaveSolution} className="w-full mt-4" disabled={saving}>
                  {saving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save Solution
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Solution Notes</CardTitle>
                <CardDescription>Add notes about your approach or insights</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Explain your approach, edge cases, or any insights..."
                  value={solution.notes || ""}
                  onChange={(e) => setSolution({ ...solution, notes: e.target.value })}
                  rows={6}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Complexity Analysis</CardTitle>
                <CardDescription>Track your solution's efficiency</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="time-complexity">Time Complexity</Label>
                  <Input
                    id="time-complexity"
                    placeholder="e.g., O(n), O(log n)"
                    value={solution.time_complexity || ""}
                    onChange={(e) => setSolution({ ...solution, time_complexity: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="space-complexity">Space Complexity</Label>
                  <Input
                    id="space-complexity"
                    placeholder="e.g., O(1), O(n)"
                    value={solution.space_complexity || ""}
                    onChange={(e) => setSolution({ ...solution, space_complexity: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card bg-gradient-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-sm">Quick Reference</CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-2 text-muted-foreground">
                <div>
                  <p className="font-semibold mb-1">Common Time Complexities:</p>
                  <ul className="space-y-0.5 ml-2">
                    <li>• O(1) - Constant</li>
                    <li>• O(log n) - Logarithmic</li>
                    <li>• O(n) - Linear</li>
                    <li>• O(n log n) - Linearithmic</li>
                    <li>• O(n²) - Quadratic</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProblemDetail;
