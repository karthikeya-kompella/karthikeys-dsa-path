import { dsaTopics } from "@/data/dsaTopics";
import { TopicCard } from "./TopicCard";

export const TopicsGrid = () => {
  const categories = Array.from(new Set(dsaTopics.map((topic) => topic.category)));

  return (
    <section id="topics" className="min-h-screen py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-hero">
            Explore DSA Topics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose a topic to dive deep into theory and practice with curated problems
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-16">
            <h3 className="text-2xl font-bold mb-6 text-foreground">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dsaTopics
                .filter((topic) => topic.category === category)
                .map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
