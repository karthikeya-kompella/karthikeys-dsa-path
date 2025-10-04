import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToTopics = () => {
    document.getElementById("topics")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRDOS43OSAzMCA4IDMxLjc5IDggMzRjMCAyLjIxIDEuNzkgNCA0IDRzNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="container mx-auto px-4 z-10 text-center text-white">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-float">
            Welcome to
          </h1>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
            Karthikey's DSA Website
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-2xl mx-auto">
            Master Data Structures & Algorithms with comprehensive theory and curated LeetCode problems
          </p>
          <Button
            onClick={scrollToTopics}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 shadow-card-hover transition-all duration-300 hover:scale-105"
          >
            Explore Topics
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-8 w-8 text-white/60" />
      </div>
    </section>
  );
};
