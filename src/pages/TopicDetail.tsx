import { useParams, useNavigate } from "react-router-dom";
import { dsaTopics } from "@/data/dsaTopics";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TopicDetail = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const topic = dsaTopics.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Topic Not Found</h1>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "Hard":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-6 text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Topics
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{topic.title}</h1>
          <p className="text-xl text-white/90">{topic.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="theory">Theory & Concepts</TabsTrigger>
            <TabsTrigger value="problems">Problems</TabsTrigger>
          </TabsList>

          <TabsContent value="theory" className="animate-fade-in">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl">Understanding {topic.title}</CardTitle>
                <CardDescription>Core concepts and fundamentals</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: topic.theory }} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="problems" className="animate-fade-in">
            <div className="space-y-4">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Practice Problems</h2>
                <p className="text-muted-foreground">
                  {topic.problems.length} curated problems from LeetCode
                </p>
              </div>

              {topic.problems.map((problem, index) => (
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
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(problem.leetcodeUrl, "_blank");
                        }}
                        className="text-primary hover:text-primary/80"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TopicDetail;
