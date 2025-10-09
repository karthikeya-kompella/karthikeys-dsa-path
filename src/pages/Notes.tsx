import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AddNoteDialog } from "@/components/AddNoteDialog";
import { ArrowLeft, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { DSAAssistant } from "@/components/DSAAssistant";
import { Search, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Note {
  id: string;
  title: string;
  content: string | null;
  created_at: string;
  updated_at: string;
}

const Notes = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (id && notes.length > 0) {
      const note = notes.find(n => n.id === id);
      if (note) {
        setSelectedNote(note);
        setContent(note.content || "");
        setTitle(note.title);
      }
    }
  }, [id, notes]);

  const fetchNotes = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("user_notes" as any)
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setNotes(data as any || []);

      if (data && data.length > 0 && !id) {
        const firstNote = (data as any)[0];
        navigate(`/notes/${firstNote.id}`);
      }
    } catch (error: any) {
      toast({
        title: "Error loading notes",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user || !selectedNote) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from("user_notes" as any)
        .update({ content, title })
        .eq("id", selectedNote.id)
        .eq("user_id", user.id);

      if (error) throw error;

      toast({
        title: "Note saved",
        description: "Your changes have been saved successfully.",
      });

      setEditingTitle(false);
      fetchNotes();
    } catch (error: any) {
      toast({
        title: "Error saving note",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (noteId: string) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("user_notes" as any)
        .delete()
        .eq("id", noteId)
        .eq("user_id", user.id);

      if (error) throw error;

      toast({
        title: "Note deleted",
        description: "The note has been removed.",
      });

      if (selectedNote?.id === noteId) {
        setSelectedNote(null);
        setContent("");
        navigate("/notes");
      }

      fetchNotes();
    } catch (error: any) {
      toast({
        title: "Error deleting note",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-64 border-r border-border bg-card/50 overflow-y-auto">
          <div className="p-4 border-b border-border space-y-3">
            <AddNoteDialog onSuccess={(noteId) => {
              fetchNotes();
              navigate(`/notes/${noteId}`);
            }} />
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
          <div className="p-2">
            {filteredNotes.length === 0 ? (
              <div className="text-center py-8 px-4 text-muted-foreground text-sm">
                {searchQuery ? "No notes found" : "No notes yet. Create your first note!"}
              </div>
            ) : (
              filteredNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => navigate(`/notes/${note.id}`)}
                  className={`p-3 mb-2 rounded-lg cursor-pointer transition-colors group ${
                    selectedNote?.id === note.id
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-muted"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{note.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(note.updated_at).toLocaleDateString()}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {selectedNote ? (
            <div className="container max-w-5xl mx-auto px-4 py-8">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      {editingTitle ? (
                        <Input
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          onBlur={() => setEditingTitle(false)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              setEditingTitle(false);
                              handleSave();
                            }
                          }}
                          autoFocus
                          className="text-2xl font-bold"
                          maxLength={200}
                        />
                      ) : (
                        <CardTitle
                          className="text-2xl cursor-pointer hover:text-primary transition-colors"
                          onClick={() => setEditingTitle(true)}
                        >
                          {title}
                        </CardTitle>
                      )}
                      <CardDescription className="mt-2">
                        Last updated: {new Date(selectedNote.updated_at).toLocaleString()}
                      </CardDescription>
                    </div>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving ? "Saving..." : "Save"}
                    </Button>
                  </div>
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
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  {notes.length === 0
                    ? "Create your first note to get started"
                    : "Select a note from the sidebar"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <DSAAssistant />
    </div>
  );
};

export default Notes;
