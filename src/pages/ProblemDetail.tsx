import { useParams, useNavigate } from "react-router-dom";
import { dsaTopics } from "@/data/dsaTopics";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ProblemDetail = () => {
  const { topicId, problemId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [solution, setSolution] = useState("");
  const [timeComplexity, setTimeComplexity] = useState("");
  const [spaceComplexity, setSpaceComplexity] = useState("");

  const topic = dsaTopics.find((t) => t.id === topicId);
  const problem = topic?.problems.find((p) => p.id === problemId);

  if (!topic || !problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Problem Not Found</h1>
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

  const handleAnalyze = () => {
    if (!solution.trim()) {
      toast({
        title: "No solution provided",
        description: "Please enter your solution code to analyze complexity.",
        variant: "destructive",
      });
      return;
    }

    // Simple complexity analysis based on common patterns
    let estimatedTime = "O(n)";
    let estimatedSpace = "O(1)";

    const solutionLower = solution.toLowerCase();

    // Time complexity patterns
    if (solutionLower.includes("for") && solutionLower.split("for").length - 1 >= 2) {
      estimatedTime = "O(n²)";
    } else if (solutionLower.includes("while") || solutionLower.includes("for")) {
      estimatedTime = "O(n)";
    } else if (solutionLower.includes("sort")) {
      estimatedTime = "O(n log n)";
    } else if (solutionLower.includes("binary") || solutionLower.includes("divide")) {
      estimatedTime = "O(log n)";
    }

    // Space complexity patterns
    if (solutionLower.includes("array") || solutionLower.includes("list") || solutionLower.includes("map") || solutionLower.includes("set")) {
      estimatedSpace = "O(n)";
    } else if (solutionLower.includes("recursion") || solutionLower.includes("recursive")) {
      estimatedSpace = "O(n) - Recursion stack";
    }

    setTimeComplexity(estimatedTime);
    setSpaceComplexity(estimatedSpace);

    toast({
      title: "Complexity Analyzed!",
      description: "Estimated time and space complexity calculated based on your solution.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-12">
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
            <h1 className="text-3xl md:text-4xl font-bold">{problem.title}</h1>
          </div>
          <Button
            variant="outline"
            onClick={() => window.open(problem.leetcodeUrl, "_blank")}
            className="bg-white/10 text-white border-white/20 hover:bg-white/20"
          >
            View on LeetCode
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-card animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Your Solution</CardTitle>
              <CardDescription>
                Paste your solution code here to analyze complexity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="// Paste your solution code here...

function twoSum(nums, target) {
    // Your implementation
}"
                className="min-h-[400px] font-mono text-sm"
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
              />
              <Button onClick={handleAnalyze} className="w-full" size="lg">
                Analyze Complexity
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6 animate-fade-in">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl">Complexity Analysis</CardTitle>
                <CardDescription>
                  Estimated time and space complexity of your solution
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-gradient-card rounded-lg border border-primary/20">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    ⏱️ Time Complexity
                  </h3>
                  <p className="text-3xl font-bold text-primary">
                    {timeComplexity || "Not analyzed yet"}
                  </p>
                </div>

                <div className="p-6 bg-gradient-card rounded-lg border border-accent/20">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    💾 Space Complexity
                  </h3>
                  <p className="text-3xl font-bold text-accent">
                    {spaceComplexity || "Not analyzed yet"}
                  </p>
                </div>

                {(timeComplexity || spaceComplexity) && (
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Note:</strong> This is an estimated analysis based on common
                      patterns in your code. For precise complexity analysis, consider the
                      actual algorithm implementation and data structures used.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Complexity Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Common Time Complexities:</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• O(1) - Constant time</li>
                    <li>• O(log n) - Logarithmic (Binary Search)</li>
                    <li>• O(n) - Linear (Single loop)</li>
                    <li>• O(n log n) - Linearithmic (Merge Sort)</li>
                    <li>• O(n²) - Quadratic (Nested loops)</li>
                    <li>• O(2ⁿ) - Exponential (Recursion)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Common Space Complexities:</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• O(1) - Constant space</li>
                    <li>• O(n) - Linear space (Array/HashMap)</li>
                    <li>• O(n) - Recursion stack depth</li>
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

export default ProblemDetail;
