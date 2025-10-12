import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, X, Loader2, Sparkles, Code, Terminal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export const DSAAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const streamChat = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dsa-assistant`;
      
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          toast({
            title: "Rate limit exceeded",
            description: "Please try again later.",
            variant: "destructive",
          });
          return;
        }
        if (response.status === 402) {
          toast({
            title: "Payment required",
            description: "Please add credits to continue.",
            variant: "destructive",
          });
          return;
        }
        throw new Error("Failed to get response");
      }

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";
      
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      let textBuffer = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].content = assistantContent;
                return newMessages;
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Error",
        description: "Failed to get response from AI assistant",
        variant: "destructive",
      });
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 rounded-full h-16 w-16 shadow-2xl bg-gradient-to-br from-primary via-purple-500 to-pink-500 hover:shadow-primary/50 transition-all duration-300 hover:scale-110 group"
        size="icon"
      >
        <div className="relative">
          <Bot className="h-7 w-7 animate-pulse" />
          <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300 animate-ping" />
        </div>
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-8 right-8 w-[420px] h-[650px] shadow-2xl flex flex-col border-2 border-primary/30 bg-card/95 backdrop-blur-md overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-10 pointer-events-none"></div>
      
      <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-pink-500 rounded-full blur-md opacity-60 animate-pulse"></div>
            <div className="relative p-2 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-pink-400 flex items-center gap-2">
              KARTHIKEYA'S AGENT
              <Terminal className="h-3 w-3 text-primary animate-pulse" />
            </h3>
            <p className="text-xs text-muted-foreground font-mono">// Your DSA Companion</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsOpen(false)}
          className="hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea ref={scrollRef} className="flex-1 p-4 relative z-10">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-pink-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
              <div className="relative p-4 rounded-full bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 border border-primary/30">
                <Code className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h4 className="text-lg font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-pink-400">
              Hey there, coder! 👋
            </h4>
            <p className="text-muted-foreground text-sm mb-4">
              I'm KARTHIKEYA'S AGENT - your personal DSA tutor
            </p>
            <div className="space-y-2 text-left max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Explain algorithms & data structures</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Code className="h-4 w-4 text-purple-400" />
                <span>Debug your LeetCode solutions</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Terminal className="h-4 w-4 text-pink-400" />
                <span>Optimize time & space complexity</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-primary via-purple-500 to-pink-500 text-primary-foreground shadow-lg"
                      : "bg-muted border border-border shadow-md"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none prose-pre:bg-background prose-code:text-primary">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          code: ({ node, inline, className, children, ...props }: any) => {
                            return inline ? (
                              <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs font-mono border border-border" {...props}>
                                {children}
                              </code>
                            ) : (
                              <code className="block bg-background p-3 rounded-lg text-xs overflow-x-auto font-mono border border-border" {...props}>
                                {children}
                              </code>
                            );
                          },
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-muted rounded-2xl px-4 py-3 border border-border shadow-md">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground font-mono">Processing...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      <div className="p-4 border-t border-border relative z-10 bg-card/50 backdrop-blur-sm">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                streamChat();
              }
            }}
            placeholder="Ask me anything about DSA..."
            className="min-h-[60px] resize-none border-border focus:border-primary transition-colors font-mono text-sm"
            disabled={isLoading}
          />
          <Button 
            onClick={streamChat} 
            disabled={isLoading || !input.trim()} 
            size="icon"
            className="h-[60px] w-[60px] bg-gradient-to-br from-primary via-purple-500 to-pink-500 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
};