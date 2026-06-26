import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RotateCcw, Coffee, Brain, TreePine, Leaf } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";

type TimerMode = "focus" | "shortBreak" | "longBreak";

const TIMER_DURATIONS = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export const PomodoroTimer = () => {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATIONS.focus);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const { playCelebrationSound } = useAudio();

  const totalTime = TIMER_DURATIONS[mode];
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleModeChange = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(TIMER_DURATIONS[newMode]);
    setIsRunning(false);
  }, []);

  const handleReset = useCallback(() => {
    setTimeLeft(TIMER_DURATIONS[mode]);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      playCelebrationSound();
      
      if (mode === "focus") {
        setCompletedSessions((prev) => prev + 1);
        const nextBreak = (completedSessions + 1) % 4 === 0 ? "longBreak" : "shortBreak";
        handleModeChange(nextBreak);
      } else {
        handleModeChange("focus");
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, completedSessions, handleModeChange, playCelebrationSound]);

  const getModeColor = () => {
    switch (mode) {
      case "focus":
        return "text-primary";
      case "shortBreak":
        return "text-accent";
      case "longBreak":
        return "text-secondary";
    }
  };

  const getModeIcon = () => {
    switch (mode) {
      case "focus":
        return <Brain className="h-5 w-5" />;
      case "shortBreak":
        return <Coffee className="h-5 w-5" />;
      case "longBreak":
        return <TreePine className="h-5 w-5" />;
    }
  };

  return (
    <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
      {/* Floating leaves decoration */}
      <div className="absolute top-2 right-2 opacity-20 animate-pulse">
        <Leaf className="h-8 w-8 text-primary" />
      </div>
      <div className="absolute bottom-4 left-4 opacity-10 animate-pulse delay-500">
        <Leaf className="h-6 w-6 text-accent rotate-45" />
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className={getModeColor()}>{getModeIcon()}</span>
          Pomodoro Timer
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Mode buttons */}
        <div className="flex gap-2">
          <Button
            variant={mode === "focus" ? "default" : "outline"}
            size="sm"
            onClick={() => handleModeChange("focus")}
            className="flex-1 text-xs"
          >
            <Brain className="h-3 w-3 mr-1" />
            Focus
          </Button>
          <Button
            variant={mode === "shortBreak" ? "default" : "outline"}
            size="sm"
            onClick={() => handleModeChange("shortBreak")}
            className="flex-1 text-xs"
          >
            <Coffee className="h-3 w-3 mr-1" />
            Short
          </Button>
          <Button
            variant={mode === "longBreak" ? "default" : "outline"}
            size="sm"
            onClick={() => handleModeChange("longBreak")}
            className="flex-1 text-xs"
          >
            <TreePine className="h-3 w-3 mr-1" />
            Long
          </Button>
        </div>

        {/* Timer display */}
        <div className="text-center py-4">
          <div className={`text-5xl font-mono font-bold ${getModeColor()}`}>
            {formatTime(timeLeft)}
          </div>
          <p className="text-sm text-muted-foreground mt-2 capitalize">
            {mode === "focus" ? "Focus Time" : mode === "shortBreak" ? "Short Break" : "Long Break"}
          </p>
        </div>

        {/* Progress bar */}
        <Progress value={progress} className="h-2" />

        {/* Control buttons */}
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={handleReset}
            className="h-10 w-10"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            onClick={() => setIsRunning(!isRunning)}
            className="px-8"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
        </div>

        {/* Session counter */}
        <div className="text-center pt-2 border-t border-border">
          <span className="text-sm text-muted-foreground">
            Sessions completed today:{" "}
            <span className="font-bold text-primary">{completedSessions}</span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
