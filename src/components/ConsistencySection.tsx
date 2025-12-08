import { PomodoroTimer } from "./PomodoroTimer";
import { DailyTasks } from "./DailyTasks";
import { Leaf, TreePine, Mountain } from "lucide-react";

export const ConsistencySection = () => {
  return (
    <section className="relative py-12 overflow-hidden">
      {/* Nature-themed background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/10 to-secondary/5" />
      
      {/* Animated nature elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating leaves */}
        <div className="absolute top-10 left-[10%] animate-float opacity-20">
          <Leaf className="h-12 w-12 text-primary" />
        </div>
        <div className="absolute top-20 right-[15%] animate-float-delayed opacity-15">
          <Leaf className="h-8 w-8 text-accent rotate-45" />
        </div>
        <div className="absolute bottom-20 left-[20%] animate-float opacity-10">
          <Leaf className="h-10 w-10 text-primary -rotate-12" />
        </div>
        <div className="absolute top-1/2 right-[8%] animate-float-delayed opacity-20">
          <Leaf className="h-6 w-6 text-secondary rotate-90" />
        </div>
        
        {/* Trees silhouettes */}
        <div className="absolute bottom-0 left-0 opacity-5">
          <TreePine className="h-48 w-48 text-primary" />
        </div>
        <div className="absolute bottom-0 right-10 opacity-5">
          <TreePine className="h-40 w-40 text-accent" />
        </div>
        <div className="absolute bottom-0 left-1/3 opacity-5">
          <TreePine className="h-32 w-32 text-primary" />
        </div>
        
        {/* Mountain silhouette */}
        <div className="absolute bottom-0 right-1/4 opacity-5">
          <Mountain className="h-36 w-36 text-secondary" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4">
            <Leaf className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Consistency Achievement</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">Build Your Daily Practice</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            "Yesterday is history, tomorrow is a mystery, but today is a gift." - Master Oogway
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <PomodoroTimer />
          <DailyTasks />
        </div>
      </div>
    </section>
  );
};
