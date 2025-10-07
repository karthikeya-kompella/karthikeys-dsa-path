import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { leetcodeSeedProblems } from "@/data/leetcodeSeedData";
import { Loader2, Database } from "lucide-react";

export const SeedLeetCodeDialog = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSeedProblems = async () => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from("leetcode_problems" as any)
        .insert(leetcodeSeedProblems as any);

      if (error) throw error;

      toast({
        title: "Success!",
        description: `Added ${leetcodeSeedProblems.length} LeetCode problems`,
      });

      setOpen(false);
      window.location.reload();
    } catch (error: any) {
      toast({
        title: "Error",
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
        <Button variant="outline" size="sm">
          <Database className="h-4 w-4 mr-2" />
          Seed LeetCode Problems
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Seed LeetCode Problems</DialogTitle>
          <DialogDescription>
            This will add {leetcodeSeedProblems.length} sample LeetCode problems to your database.
            These include problems across different topics (Arrays, Linked Lists, etc.) with varying difficulties.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Problems included:
          </p>
          <ul className="text-sm space-y-1 text-muted-foreground list-disc list-inside">
            <li>Arrays: 9 problems (3 Easy, 3 Medium, 3 Hard)</li>
            <li>Linked Lists: 9 problems (3 Easy, 3 Medium, 3 Hard)</li>
          </ul>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={handleSeedProblems} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Seed Problems
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
