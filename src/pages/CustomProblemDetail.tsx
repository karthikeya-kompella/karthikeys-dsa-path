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
import { CodeEditor } from "@/components/CodeEditor";
import { ExternalLink, Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CustomProblemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [problem, setProblem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [editingNotes, setEditingNotes] = useState(false);
  const [editingCode, setEditingCode] = useState(false);

  useEffect(() => {
    if (user && id) {
      fetchProblem();
    }
  }, [user, id]);

  const fetchProblem = async () => {
    if (!user || !id) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("user_custom_problems" as any)
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single();

      if (error) throw error;
      
      setProblem(data);
      setNotes((data as any).notes || "");
      setCode((data as any).code || "");
      setLanguage((data as any).language || "javascript");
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
      const { error } = await supabase
        .from("user_custom_problems" as any)
        .update({ notes })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      toast({
        title: "Notes saved",
        description: "Your notes have been saved successfully.",
      });

      setEditingNotes(false);
      fetchProblem();
    } catch (error: any) {
      toast({
        title: "Error saving notes",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleSaveCode = async () => {
    if (!user || !id) return;

    try {
      const { error } = await supabase
        .from("user_custom_problems" as any)
        .update({ code, language })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      toast({
        title: "Code saved",
        description: "Your code has been saved successfully.",
      });

      setEditingCode(false);
      fetchProblem();
    } catch (error: any) {
      toast({
        title: "Error saving code",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const updateProblemStatus = async (status: string) => {
    if (!user || !id) return;

    try {
      const { error } = await supabase
        .from("user_custom_problems" as any)
        .update({ 
          status,
          solved_at: status === "solved" ? new Date().toISOString() : null
        })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      toast({
        title: "Progress updated",
        description: "Your progress has been saved.",
      });

      fetchProblem();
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
      <Navbar />
      
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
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
                <Badge variant="secondary">Custom Problem</Badge>
                <Badge className={getDifficultyColor(problem.difficulty)}>
                  {problem.difficulty}
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{problem.title}</h1>
              {problem.tags && problem.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {problem.tags.map((tag: string, idx: number) => (
                    <Badge key={idx} variant="outline" className="bg-white/10 text-white border-white/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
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
              variant={problem.status === "solved" ? "default" : "outline"}
              onClick={() => updateProblemStatus("solved")}
              className={problem.status === "solved" ? "" : "bg-white/10 text-white border-white/20 hover:bg-white/20"}
            >
              Mark as Solved
            </Button>
            <Button
              size="sm"
              variant={problem.status === "attempted" ? "default" : "outline"}
              onClick={() => updateProblemStatus("attempted")}
              className={problem.status === "attempted" ? "" : "bg-white/10 text-white border-white/20 hover:bg-white/20"}
            >
              Mark as Attempted
            </Button>
            {problem.status && problem.status !== "not_started" && (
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
        <Tabs defaultValue="code" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="code">Code Section</TabsTrigger>
            <TabsTrigger value="notes">Notes Section</TabsTrigger>
          </TabsList>

          <TabsContent value="code" className="animate-fade-in">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Solution Code</CardTitle>
                    <CardDescription>
                      Write and save your solution code here
                    </CardDescription>
                  </div>
                  {editingCode ? (
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => {
                        setEditingCode(false);
                        setCode(problem.code || "");
                        setLanguage(problem.language || "javascript");
                      }}>
                        Cancel
                      </Button>
                      <Button onClick={handleSaveCode}>Save Code</Button>
                    </div>
                  ) : (
                    <Button onClick={() => setEditingCode(true)}>
                      Edit Code
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingCode && (
                  <div className="mb-4">
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="typescript">TypeScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="java">Java</SelectItem>
                        <SelectItem value="cpp">C++</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
                {editingCode || code ? (
                  <div className="border border-border rounded-lg overflow-hidden">
                    <CodeEditor
                      value={code}
                      onChange={editingCode ? setCode : undefined}
                      language={language}
                      height="500px"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No code yet. Click "Edit Code" to add your solution.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notes" className="animate-fade-in">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Problem Notes</CardTitle>
                    <CardDescription>
                      Add your approach, time/space complexity, and insights
                    </CardDescription>
                  </div>
                  {editingNotes ? (
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => {
                        setEditingNotes(false);
                        setNotes(problem.notes || "");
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

export default CustomProblemDetail;
