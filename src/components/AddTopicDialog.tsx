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
import * as Icons from "lucide-react";

const categories = ["Data Structures", "Algorithms", "Patterns", "Other"];

const iconOptions = [
  "Code", "LayoutGrid", "Type", "Link", "Layers", "GitBranch", 
  "Network", "Zap", "ArrowUpDown", "Binary", "Hash", "TreePine"
];

export const AddTopicDialog = ({ onSuccess }: { onSuccess: () => void }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const { playSuccessSound } = useAudio();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: categories[0],
    icon: iconOptions[0],
    theory: "",
    codes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("topics").insert({
        user_id: user.id,
        ...form,
      });

      if (error) throw error;

      playSuccessSound();
      toast({
        title: "Topic created!",
        description: "Your new topic has been added.",
      });

      setForm({
        title: "",
        description: "",
        category: categories[0],
        icon: iconOptions[0],
        theory: "",
        codes: "",
      });
      setOpen(false);
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error creating topic",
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
        <Button size="lg" className="shadow-card-hover">
          <Plus className="mr-2 h-5 w-5" />
          Add New Topic
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Topic</DialogTitle>
          <DialogDescription>
            Add a new DSA topic to your personal workspace
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Topic Title</Label>
            <Input
              id="title"
              placeholder="e.g., Binary Trees"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Brief description of the topic"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={form.category} onValueChange={(value) => setForm({ ...form, category: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon">Icon</Label>
              <Select value={form.icon} onValueChange={(value) => setForm({ ...form, icon: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map((iconName) => {
                    const IconComponent = Icons[iconName as keyof typeof Icons] as React.ElementType;
                    return (
                      <SelectItem key={iconName} value={iconName}>
                        <div className="flex items-center gap-2">
                          {IconComponent && <IconComponent className="h-4 w-4" />}
                          {iconName}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="theory">Theory & Notes (Markdown supported)</Label>
            <Textarea
              id="theory"
              placeholder="# What is this topic?

Key concepts and theory here...

## Time Complexity
- Operation: O(n)

## Common Patterns
1. Pattern one
2. Pattern two"
              value={form.theory}
              onChange={(e) => setForm({ ...form, theory: e.target.value })}
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="codes">Code Examples (Markdown supported)</Label>
            <Textarea
              id="codes"
              placeholder="```javascript
// Example implementation
function example() {
  // Your code here
}
```

```python
# Python implementation
def example():
    pass
```"
              value={form.codes}
              onChange={(e) => setForm({ ...form, codes: e.target.value })}
              className="min-h-[200px] font-mono text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Topic
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
