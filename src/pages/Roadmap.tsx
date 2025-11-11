import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { DSAAssistant } from "@/components/DSAAssistant";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Check, X, Trash2, Move } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface RoadmapItem {
  id: string;
  title: string;
  description: string | null;
  status: string;
  position_x: number;
  position_y: number;
  color: string;
  connected_to: string[] | null;
}

const colors = [
  { name: "primary", bg: "bg-primary/20", border: "border-primary", text: "text-primary" },
  { name: "bamboo", bg: "bg-green-500/20", border: "border-green-500", text: "text-green-400" },
  { name: "gold", bg: "bg-yellow-500/20", border: "border-yellow-500", text: "text-yellow-400" },
  { name: "jade", bg: "bg-emerald-500/20", border: "border-emerald-500", text: "text-emerald-400" },
  { name: "lotus", bg: "bg-pink-500/20", border: "border-pink-500", text: "text-pink-400" },
];

const Roadmap = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<RoadmapItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [selectedColor, setSelectedColor] = useState("primary");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const fetchItems = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("roadmap_items")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at");

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching roadmap items:", error);
      toast({
        title: "Error",
        description: "Failed to fetch roadmap items",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchItems();
    }
  }, [user]);

  const createItem = async () => {
    if (!user || !newTitle.trim()) return;

    try {
      // Clamp positions to prevent UI overflow and database issues
      const clampedX = Math.max(0, Math.min(Math.random() * 400, 2000));
      const clampedY = Math.max(0, Math.min(Math.random() * 300 + 50, 2000));
      
      const { error } = await supabase.from("roadmap_items").insert({
        user_id: user.id,
        title: newTitle,
        description: newDescription || null,
        color: selectedColor,
        position_x: clampedX,
        position_y: clampedY,
      });

      if (error) throw error;

      await fetchItems();
      setNewTitle("");
      setNewDescription("");
      setSelectedColor("primary");
      setIsDialogOpen(false);
      
      toast({
        title: "Success",
        description: "Roadmap item created!",
      });
    } catch (error) {
      console.error("Error creating item:", error);
      toast({
        title: "Error",
        description: "Failed to create item",
        variant: "destructive",
      });
    }
  };

  const toggleStatus = async (item: RoadmapItem) => {
    try {
      const newStatus = item.status === "completed" ? "in_progress" : "completed";
      const { error } = await supabase
        .from("roadmap_items")
        .update({ status: newStatus })
        .eq("id", item.id);

      if (error) throw error;
      await fetchItems();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const { error } = await supabase.from("roadmap_items").delete().eq("id", id);
      if (error) throw error;
      await fetchItems();
      toast({
        title: "Success",
        description: "Item deleted",
      });
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleDragEnd = async (itemId: string, e: React.DragEvent) => {
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Clamp positions to prevent extreme values and UI issues
    const clampedX = Math.max(0, Math.min(x, 2000));
    const clampedY = Math.max(0, Math.min(y, 2000));

    try {
      const { error } = await supabase
        .from("roadmap_items")
        .update({ position_x: clampedX, position_y: clampedY })
        .eq("id", itemId);

      if (error) throw error;
      await fetchItems();
    } catch (error) {
      console.error("Error updating position:", error);
    }
    setDraggedItem(null);
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const getColorClasses = (color: string) => {
    return colors.find((c) => c.name === color) || colors[0];
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Your DSA Roadmap
            </h2>
            <p className="text-muted-foreground font-mono">// Build your path to mastery</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary via-accent to-secondary shadow-lg hover:shadow-primary/50 text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" />
                Add Goal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Goal</DialogTitle>
                <DialogDescription>Add a new milestone to your DSA journey</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Goal title..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
                <Textarea
                  placeholder="Description (optional)..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
                <div>
                  <p className="text-sm mb-2 text-muted-foreground">Choose color:</p>
                  <div className="flex gap-2">
                    {colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 ${color.bg} ${
                          selectedColor === color.name ? color.border : "border-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={createItem} disabled={!newTitle.trim()}>
                  Create Goal
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <Card className="p-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Start Your Journey</h3>
            <p className="text-muted-foreground mb-6">
              Create your first goal and begin mapping your DSA mastery path!
            </p>
          </Card>
        ) : (
          <div
            ref={canvasRef}
            className="relative min-h-[600px] border-2 border-dashed border-border rounded-lg bg-card/50 overflow-auto"
            onDragOver={(e) => e.preventDefault()}
          >
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              {items.map((item) => {
                const connectedTo = item.connected_to || [];
                return connectedTo.map((targetId) => {
                  const target = items.find((i) => i.id === targetId);
                  if (!target) return null;
                  return (
                    <line
                      key={`${item.id}-${targetId}`}
                      x1={item.position_x + 100}
                      y1={item.position_y + 50}
                      x2={target.position_x + 100}
                      y2={target.position_y + 50}
                      stroke="hsl(var(--primary))"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.3"
                    />
                  );
                });
              })}
            </svg>

            {items.map((item) => {
              const colorClasses = getColorClasses(item.color);
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggedItem(item.id)}
                  onDragEnd={(e) => handleDragEnd(item.id, e)}
                  style={{
                    position: "absolute",
                    left: `${item.position_x}px`,
                    top: `${item.position_y}px`,
                    cursor: draggedItem === item.id ? "grabbing" : "grab",
                    zIndex: 1,
                  }}
                  className="w-[200px] animate-fade-in"
                >
                  <Card
                    className={`p-4 border-2 ${colorClasses.border} ${colorClasses.bg} backdrop-blur-sm hover:shadow-lg transition-all duration-300`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Move className={`h-4 w-4 ${colorClasses.text}`} />
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={() => toggleStatus(item)}
                        >
                          {item.status === "completed" ? (
                            <Check className="h-4 w-4 text-green-400" />
                          ) : (
                            <div className="h-4 w-4 border-2 border-muted-foreground rounded" />
                          )}
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={() => deleteItem(item.id)}
                        >
                          <Trash2 className="h-3 w-3 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <h4 className={`font-bold mb-1 ${colorClasses.text} ${
                      item.status === "completed" ? "line-through opacity-60" : ""
                    }`}>
                      {item.title}
                    </h4>
                    {item.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <DSAAssistant />
    </div>
  );
};

export default Roadmap;