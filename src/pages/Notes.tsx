import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Notes = () => {
  const [content, setContent] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Notes</h1>
          <p className="text-xl text-white/90">
            Your personal Notion-like workspace with code highlighting
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Quick Notes</CardTitle>
            <CardDescription>
              Paste code and text - it will automatically format with syntax highlighting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RichTextEditor
              content={content}
              onChange={setContent}
              editable={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Notes;
