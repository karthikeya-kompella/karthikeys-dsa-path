import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Target, Sparkles } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export const DailyTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Solve 2 LeetCode problems", completed: false },
    { id: "2", text: "Review yesterday's solutions", completed: false },
    { id: "3", text: "Study one new DSA concept", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const { playCelebrationSound } = useAudio();

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: newTask.trim(), completed: false },
    ]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          if (!task.completed) {
            playCelebrationSound();
          }
          return { ...task, completed: !task.completed };
        }
        return task;
      })
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <Card className="relative overflow-hidden border-accent/20 bg-gradient-to-br from-card via-card to-accent/5">
      {/* Decorative elements */}
      <div className="absolute top-2 right-2 opacity-20">
        <Target className="h-8 w-8 text-accent animate-pulse" />
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-lg">
          <span className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            Daily Goals
          </span>
          <span className="text-sm font-normal text-muted-foreground">
            {completedCount}/{tasks.length}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress indicator */}
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Add task input */}
        <div className="flex gap-2">
          <Input
            placeholder="Add a new goal..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 text-sm"
          />
          <Button size="icon" onClick={addTask} variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Task list */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {tasks.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-4">
              No goals set. Add one above!
            </p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  task.completed
                    ? "bg-primary/10 opacity-60"
                    : "bg-muted/50 hover:bg-muted"
                }`}
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="border-primary"
                />
                <span
                  className={`flex-1 text-sm ${
                    task.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {task.text}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 opacity-50 hover:opacity-100 hover:text-destructive"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Motivational message */}
        {progressPercent === 100 && tasks.length > 0 && (
          <div className="text-center py-2 bg-primary/10 rounded-lg">
            <span className="text-sm font-medium text-primary">
              🎉 All goals completed! Great work, warrior!
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
