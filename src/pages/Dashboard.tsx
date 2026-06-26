import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { AddTopicDialog } from "@/components/AddTopicDialog";
import { SeedTopicsDialog } from "@/components/SeedTopicsDialog";
import { TopicCard } from "@/components/TopicCard";

import { AchievementsDisplay } from "@/components/AchievementsDisplay";
import { ConsistencySection } from "@/components/ConsistencySection";
import { LeetCodeProfile } from "@/components/LeetCodeProfile";
import { useAchievements } from "@/hooks/useAchievements";
import { Loader2, ExternalLink, Code2, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import poMeditation from "@/assets/po-meditation.png";

interface Topic {
  id: string;
  title: string;
  description: string | null;
  category: string;
  icon: string;
  theory: string | null;
  created_at: string;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const { checkAndUnlockAchievements } = useAchievements();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const fetchTopics = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("topics")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setTopics(data || []);
    } catch (error) {
      console.error("Error fetching topics:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTopics();
      checkAndUnlockAchievements();
    }
  }, [user]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const categories = Array.from(new Set(topics.map((t) => t.category)));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-purple-500/5 to-transparent"></div>
        
        {/* Po meditation image */}
        <div className="absolute top-10 right-10 opacity-20 pointer-events-none hidden lg:block">
          <img src={poMeditation} alt="" className="w-64 h-64 object-contain animate-pulse" />
        </div>
        
        {/* Floating code symbols */}
        <div className="absolute top-20 left-10 text-6xl opacity-10 animate-pulse">{"{ }"}</div>
        <div className="absolute top-40 right-20 text-5xl opacity-10 animate-pulse delay-300">{"< />"}</div>
        <div className="absolute bottom-20 left-1/4 text-4xl opacity-10 animate-pulse delay-700">{"[ ]"}</div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-mono text-primary">🥋 Your Personal Code Dojo</span>
          </div>
          
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Karthikeya's
              </span>
              <br />
              <span className="text-4xl md:text-6xl">DSA Dojo</span>
            </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Master Data Structures & Algorithms with your personalized learning hub.
            <br />
            <span className="text-sm opacity-75">Track problems, save solutions, ace interviews.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <AddTopicDialog onSuccess={fetchTopics} />
            <SeedTopicsDialog onSuccess={fetchTopics} />
          </div>
          <div className="flex gap-2 text-sm text-muted-foreground items-center justify-center flex-wrap">
            <span className="font-mono">Quick start:</span>
            <span className="px-3 py-1 bg-card border border-border rounded-md">Arrays</span>
            <span className="px-3 py-1 bg-card border border-border rounded-md">Linked Lists</span>
            <span className="px-3 py-1 bg-card border border-border rounded-md">Trees</span>
            <span className="px-3 py-1 bg-card border border-border rounded-md">Graphs</span>
            <span className="px-3 py-1 bg-card border border-border rounded-md">DP</span>
          </div>
          
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{topics.length}</div>
              <div className="text-sm text-muted-foreground">Topics</div>
            </div>
            <div className="text-center border-x border-border">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {topics.reduce((acc, topic) => acc + (topic.theory ? 1 : 0), 0)}
              </div>
              <div className="text-sm text-muted-foreground">Notes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400 mb-2">0</div>
              <div className="text-sm text-muted-foreground">Problems</div>
            </div>
          </div>
        </div>
      </section>

      {/* LeetCode Profile Tracker */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <LeetCodeProfile />
        </div>
      </section>

      {/* Consistency Section - Pomodoro & Daily Tasks */}
      <ConsistencySection />

      {/* Achievements Section */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <AchievementsDisplay />
        </div>
      </section>

      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Quick Resources</h2>
            <p className="text-muted-foreground">Jump to popular DSA problems and tutorials</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-orange-500" />
                  LeetCode Problems
                </CardTitle>
                <CardDescription>Practice coding problems by difficulty</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://leetcode.com/problemset/?difficulty=EASY" target="_blank" rel="noopener noreferrer">
                    Easy Problems
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://leetcode.com/problemset/?difficulty=MEDIUM" target="_blank" rel="noopener noreferrer">
                    Medium Problems
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://leetcode.com/problemset/?difficulty=HARD" target="_blank" rel="noopener noreferrer">
                    Hard Problems
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://leetcode.com/problem-list/top-interview-questions/" target="_blank" rel="noopener noreferrer">
                    Top Interview Questions
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  GeeksforGeeks
                </CardTitle>
                <CardDescription>Learn DSA concepts and practice</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://www.geeksforgeeks.org/data-structures/" target="_blank" rel="noopener noreferrer">
                    Data Structures
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://www.geeksforgeeks.org/fundamentals-of-algorithms/" target="_blank" rel="noopener noreferrer">
                    Algorithms
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://www.geeksforgeeks.org/explore?page=1&sortBy=submissions&itm_source=geeksforgeeks&itm_medium=main_header&itm_campaign=practice_header" target="_blank" rel="noopener noreferrer">
                    Practice Problems
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <a href="https://www.geeksforgeeks.org/top-100-data-structure-and-algorithms-dsa-interview-questions-topic-wise/" target="_blank" rel="noopener noreferrer">
                    Top 100 DSA Problems
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : topics.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold mb-4">No topics yet</h3>
              <p className="text-muted-foreground mb-8">
                Create your first topic to start organizing your DSA notes!
              </p>
            </div>
          ) : (
            <>
              {categories.length === 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topics.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} />
                  ))}
                </div>
              ) : (
                categories.map((category) => (
                  <div key={category} className="mb-16">
                    <h2 className="text-3xl font-bold mb-6">{category}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {topics
                        .filter((topic) => topic.category === category)
                        .map((topic) => (
                          <TopicCard key={topic.id} topic={topic} />
                        ))}
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
