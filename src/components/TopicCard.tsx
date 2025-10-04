import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DSATopic } from "@/data/dsaTopics";
import * as Icons from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TopicCardProps {
  topic: DSATopic;
}

export const TopicCard = ({ topic }: TopicCardProps) => {
  const navigate = useNavigate();
  const IconComponent = Icons[topic.icon as keyof typeof Icons] as React.ElementType;

  return (
    <Card
      onClick={() => navigate(`/topic/${topic.id}`)}
      className="cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:scale-105 bg-gradient-card border-primary/20 animate-fade-in"
    >
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          {IconComponent && <IconComponent className="h-8 w-8 text-primary" />}
          <Badge variant="secondary" className="text-xs">
            {topic.category}
          </Badge>
        </div>
        <CardTitle className="text-xl">{topic.title}</CardTitle>
        <CardDescription className="text-base">{topic.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground">
          {topic.problems.length} Problems
        </div>
      </CardContent>
    </Card>
  );
};
