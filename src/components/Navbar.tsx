import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Code2, LogOut, User, Trophy, Instagram, Map } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AudioSettings } from "@/components/AudioSettings";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 px-4 pt-4">
      <div className="container mx-auto glass glass-sheen rounded-2xl px-6 py-3 flex items-center justify-between">
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity relative z-10"
        >
          <div className="p-2 rounded-xl bg-gradient-to-tr from-primary/30 to-secondary/30 border border-primary/30 shadow-[0_0_20px_-5px_hsl(80_60%_45%_/_0.5)]">
            <Code2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent tracking-tight">
              🐼 DSA Dojo
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Master the Code, Warrior</p>
          </div>
        </div>


        <div className="flex items-center gap-2 relative z-10">
          {user && (
            <>
              <Button 
                variant="ghost" 
                onClick={() => navigate("/leetcode")}
                className="hidden md:flex items-center gap-2"
              >
                <Trophy className="h-4 w-4" />
                LeetCode
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => navigate("/notes")}
                className="hidden md:flex items-center gap-2"
              >
                <Code2 className="h-4 w-4" />
                Notes
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => navigate("/roadmap")}
                className="hidden md:flex items-center gap-2"
              >
                <Map className="h-4 w-4" />
                Roadmap
              </Button>
              <Button 
                variant="ghost" 
                asChild
                className="hidden md:flex items-center gap-2"
              >
                <a href="https://instagram.com/yourstrulykarthikeya" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                  @yourstrulykarthikeya
                </a>
              </Button>
              <AudioSettings />
            </>
          )}
          
          {user && (
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  );
};
