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
import { Loader2, BookOpen, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { dsaSeedTopics } from "@/data/dsaSeedTopics";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

export const SeedTopicsDialog = ({ onSuccess }: { onSuccess: () => void }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const { user } = useAuth();
  const { toast } = useToast();

  const categories = Array.from(new Set(dsaSeedTopics.map((t) => t.category)));

  const handleSelectAll = (category: string) => {
    const categoryTopics = dsaSeedTopics
      .filter((t) => t.category === category)
      .map((t) => t.title);
    
    const allSelected = categoryTopics.every((title) =>
      selectedTopics.includes(title)
    );

    if (allSelected) {
      setSelectedTopics(selectedTopics.filter((t) => !categoryTopics.includes(t)));
    } else {
      setSelectedTopics([...new Set([...selectedTopics, ...categoryTopics])]);
    }
  };

  const toggleTopic = (title: string) => {
    setSelectedTopics((prev) =>
      prev.includes(title)
        ? prev.filter((t) => t !== title)
        : [...prev, title]
    );
  };

  const handleImport = async () => {
    if (!user || selectedTopics.length === 0) {
      toast({
        title: "No topics selected",
        description: "Please select at least one topic to import.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const topicsToImport = dsaSeedTopics.filter((t) =>
        selectedTopics.includes(t.title)
      );

      console.log('Importing topics:', topicsToImport.length);

      const { data, error } = await supabase.from("topics").insert(
        topicsToImport.map((topic) => ({
          user_id: user.id,
          title: topic.title,
          description: topic.description,
          category: topic.category,
          icon: topic.icon,
          theory: topic.theory,
        }))
      ).select();

      if (error) {
        console.error('Import error:', error);
        throw error;
      }

      console.log('Successfully imported:', data?.length);

      toast({
        title: "Topics imported!",
        description: `Successfully added ${selectedTopics.length} topics to your workspace.`,
      });

      setSelectedTopics([]);
      setOpen(false);
      onSuccess();
    } catch (error: any) {
      console.error('Error importing topics:', error);
      toast({
        title: "Error importing topics",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="shadow-card-hover">
          <BookOpen className="mr-2 h-5 w-5" />
          Import DSA Topics
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Import DSA Topics from GeeksforGeeks</DialogTitle>
          <DialogDescription>
            Select topics to add to your workspace. Each comes with basic theory notes that you can customize.
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-6">
            {categories.map((category) => {
              const categoryTopics = dsaSeedTopics.filter((t) => t.category === category);
              const allSelected = categoryTopics.every((t) =>
                selectedTopics.includes(t.title)
              );
              
              return (
                <div key={category} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{category}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSelectAll(category)}
                    >
                      {allSelected ? "Deselect All" : "Select All"}
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categoryTopics.map((topic) => {
                      const isSelected = selectedTopics.includes(topic.title);
                      return (
                        <div
                          key={topic.title}
                          onClick={() => toggleTopic(topic.title)}
                          className={`
                            flex items-start gap-3 p-3 rounded-lg border cursor-pointer
                            transition-all hover:shadow-md
                            ${isSelected 
                              ? "border-primary bg-primary/5" 
                              : "border-border bg-card hover:border-primary/50"
                            }
                          `}
                        >
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={() => toggleTopic(topic.title)}
                            className="mt-1"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm">{topic.title}</h4>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {topic.description}
                            </p>
                          </div>
                          {isSelected && (
                            <Check className="h-4 w-4 text-primary flex-shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            {selectedTopics.length} topic{selectedTopics.length !== 1 ? "s" : ""} selected
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleImport}
              disabled={loading || selectedTopics.length === 0}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Import {selectedTopics.length > 0 && `(${selectedTopics.length})`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
