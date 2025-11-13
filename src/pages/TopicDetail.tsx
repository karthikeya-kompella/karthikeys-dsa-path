import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useAudio } from "@/contexts/AudioContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Loader2, Edit, Trash2, Save } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddProblemDialog } from "@/components/AddProblemDialog";
import { RichTextEditor } from "@/components/RichTextEditor";
import { useToast } from "@/hooks/use-toast";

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
  description: string | null;
  theory: string | null;
  codes: string | null;
  category: string;
}

const NewTopicDetail = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const { playSuccessSound } = useAudio();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesContent, setNotesContent] = useState("");
  const [isEditingCodes, setIsEditingCodes] = useState(false);
  const [codesContent, setCodesContent] = useState("");

  const fetchTopicAndProblems = async () => {
    if (!user || !topicId) return;

    setLoading(true);
    try {
      const { data: topicData, error: topicError } = await supabase
        .from("topics")
        .select("*")
        .eq("id", topicId)
        .eq("user_id", user.id)
        .single();

      if (topicError) throw topicError;
      setTopic(topicData);
      setNotesContent(topicData.theory || '');
      setCodesContent(topicData.codes || '');

      const { data: problemsData, error: problemsError } = await supabase
        .from("problems")
        .select("*")
        .eq("topic_id", topicId)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (problemsError) throw problemsError;
      setProblems(problemsData || []);
    } catch (error: any) {
      toast({
        title: "Error loading topic",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && topicId) {
      fetchTopicAndProblems();
    }
  }, [user, topicId]);

  const handleDeleteProblem = async (problemId: string) => {
    if (!confirm("Are you sure you want to delete this problem?")) return;

    try {
      const { error } = await supabase
        .from("problems")
        .delete()
        .eq("id", problemId);

      if (error) throw error;

      toast({
        title: "Problem deleted",
        description: "Problem has been removed.",
      });

      fetchTopicAndProblems();
    } catch (error: any) {
      toast({
        title: "Error deleting problem",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleSaveNotes = async () => {
    if (!topicId || !user) return;

    try {
      const { error } = await supabase
        .from("topics")
        .update({ theory: notesContent })
        .eq("id", topicId)
        .eq("user_id", user.id);

      if (error) throw error;

      setTopic((prev) => prev ? { ...prev, theory: notesContent } : null);
      setIsEditingNotes(false);

      playSuccessSound();
      toast({
        title: "Notes saved",
        description: "Your notes have been updated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving notes",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleSaveCodes = async () => {
    if (!topicId || !user) return;

    try {
      const { error } = await supabase
        .from("topics")
        .update({ codes: codesContent })
        .eq("id", topicId)
        .eq("user_id", user.id);

      if (error) throw error;

      setTopic((prev) => prev ? { ...prev, codes: codesContent } : null);
      setIsEditingCodes(false);

      playSuccessSound();
      toast({
        title: "Codes saved",
        description: "Your code examples have been updated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving codes",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading || !topic) {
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
            onClick={() => navigate("/")}
            className="mb-6 text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Topics
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{topic.title}</h1>
          <p className="text-xl text-white/90">{topic.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="grid w-full max-w-xl grid-cols-3 mb-8">
            <TabsTrigger value="theory">Theory & Notes</TabsTrigger>
            <TabsTrigger value="codes">Code Examples</TabsTrigger>
            <TabsTrigger value="problems">Problems ({problems.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="theory" className="animate-fade-in">
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Understanding {topic.title}</CardTitle>
                    <CardDescription>Your personal notes and theory</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {isEditingNotes ? (
                      <>
                        <Button onClick={handleSaveNotes} size="sm">
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditingNotes(false);
                            setNotesContent(topic.theory || '');
                          }}
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditingNotes(true)} size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Notes
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isEditingNotes ? (
                  <RichTextEditor
                    content={notesContent}
                    onChange={setNotesContent}
                    editable={true}
                  />
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {topic.theory ? (
                      <RichTextEditor
                        content={topic.theory}
                        onChange={() => {}}
                        editable={false}
                      />
                    ) : (
                      <p className="text-muted-foreground">No theory notes yet. Click "Edit Notes" to add your notes.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="codes" className="animate-fade-in">
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Code Examples for {topic.title}</CardTitle>
                    <CardDescription>Your code implementations and examples</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {isEditingCodes ? (
                      <>
                        <Button onClick={handleSaveCodes} size="sm">
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditingCodes(false);
                            setCodesContent(topic.codes || '');
                          }}
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditingCodes(true)} size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Codes
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isEditingCodes ? (
                  <RichTextEditor
                    content={codesContent}
                    onChange={setCodesContent}
                    editable={true}
                  />
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {topic.codes ? (
                      <RichTextEditor
                        content={topic.codes}
                        onChange={() => {}}
                        editable={false}
                      />
                    ) : (
                      <p className="text-muted-foreground">No code examples yet. Click "Edit Codes" to add your implementations.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="problems" className="animate-fade-in">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Practice Problems</h2>
                  <p className="text-muted-foreground">
                    {problems.length} problem{problems.length !== 1 ? "s" : ""} in this topic
                  </p>
                </div>
                <AddProblemDialog topicId={topicId!} onSuccess={fetchTopicAndProblems} />
              </div>

              {problems.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">No problems yet</p>
                  <p className="text-sm text-muted-foreground">Add your first problem to start tracking your progress!</p>
                </Card>
              ) : (
                problems.map((problem, index) => (
                  <Card
                    key={problem.id}
                    className="shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
                    onClick={() => navigate(`/problem/${topicId}/${problem.id}`)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-semibold text-muted-foreground">
                              #{index + 1}
                            </span>
                            <Badge className={getDifficultyColor(problem.difficulty)}>
                              {problem.difficulty}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl hover:text-primary transition-colors">
                            {problem.title}
                          </CardTitle>
                          {problem.description && (
                            <CardDescription className="mt-2">{problem.description}</CardDescription>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {problem.leetcode_url && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(problem.leetcode_url!, "_blank");
                              }}
                              className="text-primary hover:text-primary/80"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProblem(problem.id);
                            }}
                            className="text-destructive hover:text-destructive/80"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default NewTopicDetail;
