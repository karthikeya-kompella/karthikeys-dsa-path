import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import * as Icons from "lucide-react";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Topic {
  id: string;
  title: string;
  description: string | null;
  category: string;
  icon: string;
}

interface TopicCardProps {
  topic: Topic;
  onDelete?: () => void;
}

export const TopicCard = ({ topic, onDelete }: TopicCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const IconComponent = Icons[topic.icon as keyof typeof Icons] as React.ElementType || Icons.Code;

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!window.confirm(`Are you sure you want to delete "${topic.title}"? This will also delete all associated problems.`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from("topics")
        .delete()
        .eq("id", topic.id);

      if (error) throw error;

      toast({
        title: "Topic deleted",
        description: `${topic.title} has been removed.`,
      });

      if (onDelete) {
        onDelete();
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <Card
      onClick={() => navigate(`/topic/${topic.id}`)}
      className="cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:scale-105 bg-gradient-card border-primary/20 animate-fade-in"
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              {IconComponent && <IconComponent className="h-8 w-8 text-primary" />}
              <Badge variant="secondary" className="text-xs">
                {topic.category}
              </Badge>
            </div>
            <CardTitle className="text-xl">{topic.title}</CardTitle>
            <CardDescription className="text-base">{topic.description}</CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 -mt-2"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
};
