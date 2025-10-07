import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeEditor } from "@/components/CodeEditor";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Plus } from "lucide-react";
import { z } from "zod";

const problemSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  leetcode_url: z.string().trim().url("Must be a valid URL").max(500, "URL too long"),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
});

interface AddCustomProblemDialogProps {
  onSuccess: () => void;
}

export const AddCustomProblemDialog = ({ onSuccess }: AddCustomProblemDialogProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [title, setTitle] = useState("");
  const [leetcodeUrl, setLeetcodeUrl] = useState("");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState("");

  const resetForm = () => {
    setTitle("");
    setLeetcodeUrl("");
    setDifficulty("Medium");
    setCode("");
    setLanguage("javascript");
    setNotes("");
    setTags("");
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to add problems",
        variant: "destructive",
      });
      return;
    }

    try {
      // Validate input
      const validatedData = problemSchema.parse({
        title: title.trim(),
        leetcode_url: leetcodeUrl.trim(),
        difficulty,
      });

      setLoading(true);

      const tagsArray = tags
        .split(",")
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      const { error } = await supabase
        .from("user_custom_problems" as any)
        .insert({
          user_id: user.id,
          title: validatedData.title,
          leetcode_url: validatedData.leetcode_url,
          difficulty: validatedData.difficulty,
          code: code.trim() || null,
          language,
          notes: notes.trim() || null,
          tags: tagsArray.length > 0 ? tagsArray : null,
        });

      if (error) throw error;

      toast({
        title: "Problem added!",
        description: "Your custom problem has been saved successfully.",
      });

      resetForm();
      setOpen(false);
      onSuccess();
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error adding problem",
          description: error.message,
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Custom Problem
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Custom LeetCode Problem</DialogTitle>
          <DialogDescription>
            Add your own problem with code and notes in three sections
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Problem Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Two Sum"
              maxLength={200}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">LeetCode URL *</Label>
            <Input
              id="url"
              value={leetcodeUrl}
              onChange={(e) => setLeetcodeUrl(e.target.value)}
              placeholder="https://leetcode.com/problems/two-sum/"
              maxLength={500}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty *</Label>
              <Select value={difficulty} onValueChange={(value: any) => setDifficulty(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Easy">Easy</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Array, Hash Table"
                maxLength={200}
              />
            </div>
          </div>

          <Tabs defaultValue="code" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="code">Code Section</TabsTrigger>
              <TabsTrigger value="notes">Notes Section</TabsTrigger>
            </TabsList>

            <TabsContent value="code" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Programming Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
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

              <div className="space-y-2">
                <Label>Your Solution Code</Label>
                <div className="border border-border rounded-lg overflow-hidden">
                  <CodeEditor
                    value={code}
                    onChange={setCode}
                    language={language}
                    height="300px"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notes" className="space-y-4">
              <div className="space-y-2">
                <Label>Problem Notes & Approach</Label>
                <RichTextEditor
                  content={notes}
                  onChange={setNotes}
                  editable={true}
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-2 justify-end pt-4">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? "Adding..." : "Add Problem"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
