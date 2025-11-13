import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import { Plus, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useAudio } from "@/contexts/AudioContext";
import { useToast } from "@/hooks/use-toast";

const difficulties = ["Easy", "Medium", "Hard"];

export const AddProblemDialog = ({ topicId, onSuccess }: { topicId: string; onSuccess: () => void }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const { playSuccessSound } = useAudio();

  const [form, setForm] = useState({
    title: "",
    difficulty: "Medium",
    leetcode_url: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("problems").insert({
        user_id: user.id,
        topic_id: topicId,
        ...form,
      });

      if (error) throw error;

      playSuccessSound();
      toast({
        title: "Problem added!",
        description: "Your problem has been added to this topic.",
      });

      setForm({
        title: "",
        difficulty: "Medium",
        leetcode_url: "",
        description: "",
      });
      setOpen(false);
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error adding problem",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Problem
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Add New Problem</DialogTitle>
          <DialogDescription>
            Add a coding problem to this topic
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="problem-title">Problem Title</Label>
            <Input
              id="problem-title"
              placeholder="e.g., Two Sum"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={form.difficulty} onValueChange={(value) => setForm({ ...form, difficulty: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((diff) => (
                  <SelectItem key={diff} value={diff}>
                    {diff}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="leetcode-url">LeetCode URL (optional)</Label>
            <Input
              id="leetcode-url"
              type="url"
              placeholder="https://leetcode.com/problems/..."
              value={form.leetcode_url}
              onChange={(e) => setForm({ ...form, leetcode_url: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="problem-description">Description (optional)</Label>
            <Textarea
              id="problem-description"
              placeholder="Problem description or notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Problem
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
