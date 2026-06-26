import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Loader2, ExternalLink, Trophy, Flame, Target, Code2, RefreshCw, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LeetCodeData {
  matchedUser: {
    username: string;
    profile: {
      ranking: number;
      reputation: number;
      userAvatar: string;
      realName: string;
      countryName: string;
    };
    submitStats: {
      acSubmissionNum: { difficulty: string; count: number; submissions: number }[];
      totalSubmissionNum: { difficulty: string; count: number; submissions: number }[];
    };
    languageProblemCount: { languageName: string; problemsSolved: number }[];
    tagProblemCounts: {
      advanced: { tagName: string; problemsSolved: number }[];
      intermediate: { tagName: string; problemsSolved: number }[];
      fundamental: { tagName: string; problemsSolved: number }[];
    };
  };
  userContestRanking: {
    attendedContestsCount: number;
    rating: number;
    globalRanking: number;
    topPercentage: number;
  } | null;
  recentAcSubmissionList: {
    id: string;
    title: string;
    titleSlug: string;
    timestamp: string;
  }[];
}

const STORAGE_KEY = "leetcode_username";

export const LeetCodeProfile = () => {
  const [username, setUsername] = useState(() => localStorage.getItem(STORAGE_KEY) || "coder_karthikeya");
  const [inputUsername, setInputUsername] = useState(username);
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async (uname: string) => {
    setLoading(true);
    setError(null);
    try {
      const { data: result, error: fnError } = await supabase.functions.invoke("leetcode-profile", {
        body: { username: uname },
      });
      if (fnError) throw fnError;
      if (result?.error) throw new Error(result.error);
      setData(result);
      localStorage.setItem(STORAGE_KEY, uname);
      setUsername(uname);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch profile");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile(username);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUsername.trim()) fetchProfile(inputUsername.trim());
  };

  const stats = data?.matchedUser?.submitStats?.acSubmissionNum || [];
  const easy = stats.find((s) => s.difficulty === "Easy");
  const medium = stats.find((s) => s.difficulty === "Medium");
  const hard = stats.find((s) => s.difficulty === "Hard");
  const total = stats.find((s) => s.difficulty === "All");

  // LeetCode total problem counts (approximate, updated periodically)
  const TOTAL_EASY = 880;
  const TOTAL_MEDIUM = 1850;
  const TOTAL_HARD = 830;

  return (
    <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
      <div className="absolute top-2 right-2 opacity-10">
        <Code2 className="h-16 w-16 text-primary" />
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between flex-wrap gap-2">
          <span className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            LeetCode Tracker
          </span>
          {data?.matchedUser && (
            <a
              href={`https://leetcode.com/u/${data.matchedUser.username}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
            >
              View profile <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </CardTitle>

        <form onSubmit={handleSubmit} className="flex gap-2 mt-3">
          <Input
            placeholder="LeetCode username"
            value={inputUsername}
            onChange={(e) => setInputUsername(e.target.value)}
            className="flex-1 text-sm"
            maxLength={50}
          />
          <Button type="submit" size="sm" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          </Button>
        </form>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
            {error}
          </div>
        )}

        {loading && !data && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {data?.matchedUser && (
          <>
            {/* Profile header */}
            <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg">
              {data.matchedUser.profile.userAvatar ? (
                <img
                  src={data.matchedUser.profile.userAvatar}
                  alt={data.matchedUser.username}
                  className="h-12 w-12 rounded-full border-2 border-primary/30"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">
                  {data.matchedUser.profile.realName || data.matchedUser.username}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  @{data.matchedUser.username}
                  {data.matchedUser.profile.ranking > 0 && (
                    <span className="ml-2">• Rank #{data.matchedUser.profile.ranking.toLocaleString()}</span>
                  )}
                </p>
              </div>
            </div>

            {/* Total solved hero */}
            <div className="text-center py-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
              <p className="text-4xl font-bold text-primary">{total?.count || 0}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Problems Solved
              </p>
            </div>

            {/* Difficulty breakdown */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-green-500 font-medium">Easy</span>
                  <span className="text-muted-foreground">{easy?.count || 0} / {TOTAL_EASY}</span>
                </div>
                <Progress value={((easy?.count || 0) / TOTAL_EASY) * 100} className="h-2 [&>div]:bg-green-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-yellow-500 font-medium">Medium</span>
                  <span className="text-muted-foreground">{medium?.count || 0} / {TOTAL_MEDIUM}</span>
                </div>
                <Progress value={((medium?.count || 0) / TOTAL_MEDIUM) * 100} className="h-2 [&>div]:bg-yellow-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-red-500 font-medium">Hard</span>
                  <span className="text-muted-foreground">{hard?.count || 0} / {TOTAL_HARD}</span>
                </div>
                <Progress value={((hard?.count || 0) / TOTAL_HARD) * 100} className="h-2 [&>div]:bg-red-500" />
              </div>
            </div>

            {/* Contest stats */}
            {data.userContestRanking && (
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-muted/40 p-2 rounded-lg text-center">
                  <Flame className="h-4 w-4 mx-auto text-orange-500 mb-1" />
                  <p className="text-sm font-bold">{Math.round(data.userContestRanking.rating)}</p>
                  <p className="text-[10px] text-muted-foreground">Contest Rating</p>
                </div>
                <div className="bg-muted/40 p-2 rounded-lg text-center">
                  <Target className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                  <p className="text-sm font-bold">Top {data.userContestRanking.topPercentage.toFixed(1)}%</p>
                  <p className="text-[10px] text-muted-foreground">{data.userContestRanking.attendedContestsCount} contests</p>
                </div>
              </div>
            )}

            {/* Top tags */}
            {data.matchedUser.tagProblemCounts && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                  Top Topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ...data.matchedUser.tagProblemCounts.fundamental,
                    ...data.matchedUser.tagProblemCounts.intermediate,
                    ...data.matchedUser.tagProblemCounts.advanced,
                  ]
                    .sort((a, b) => b.problemsSolved - a.problemsSolved)
                    .slice(0, 8)
                    .map((tag) => (
                      <Badge key={tag.tagName} variant="secondary" className="text-[10px]">
                        {tag.tagName} · {tag.problemsSolved}
                      </Badge>
                    ))}
                </div>
              </div>
            )}

            {/* Recent solved problems */}
            {data.recentAcSubmissionList?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                  Recently Solved ({data.recentAcSubmissionList.length})
                </p>
                <ScrollArea className="h-56 rounded-lg border border-border/50">
                  <div className="p-2 space-y-1">
                    {data.recentAcSubmissionList.map((sub) => (
                      <a
                        key={sub.id}
                        href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2 rounded-md hover:bg-muted/60 transition-colors group"
                      >
                        <span className="text-xs truncate group-hover:text-primary">{sub.title}</span>
                        <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                          {new Date(parseInt(sub.timestamp) * 1000).toLocaleDateString()}
                        </span>
                      </a>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};
