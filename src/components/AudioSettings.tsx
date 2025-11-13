import { Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useAudio } from "@/contexts/AudioContext";

export const AudioSettings = () => {
  const { settings, toggleBackgroundMusic, toggleSoundEffects, setVolume } = useAudio();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          {settings.backgroundMusicEnabled || settings.soundEffectsEnabled ? (
            <Volume2 className="h-5 w-5" />
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
          {settings.backgroundMusicEnabled && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-card/95 backdrop-blur-sm border-primary/20">
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              Audio Settings
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Enhance your learning experience with traditional Chinese music and celebration sounds
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="background-music" className="flex flex-col gap-1 cursor-pointer">
                <span className="font-medium">Background Music</span>
                <span className="text-xs text-muted-foreground">
                  Traditional Chinese instrumental
                </span>
              </Label>
              <Switch
                id="background-music"
                checked={settings.backgroundMusicEnabled}
                onCheckedChange={toggleBackgroundMusic}
              />
            </div>

            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="sound-effects" className="flex flex-col gap-1 cursor-pointer">
                <span className="font-medium">Sound Effects</span>
                <span className="text-xs text-muted-foreground">
                  Kung Fu Panda celebration sounds
                </span>
              </Label>
              <Switch
                id="sound-effects"
                checked={settings.soundEffectsEnabled}
                onCheckedChange={toggleSoundEffects}
              />
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="volume" className="font-medium">
                  Volume
                </Label>
                <span className="text-sm text-muted-foreground">
                  {Math.round(settings.volume * 100)}%
                </span>
              </div>
              <Slider
                id="volume"
                min={0}
                max={1}
                step={0.1}
                value={[settings.volume]}
                onValueChange={(value) => setVolume(value[0])}
                className="w-full"
              />
            </div>
          </div>

          <div className="pt-2 text-xs text-muted-foreground border-t border-border">
            <p>🎵 Music plays when enabled</p>
            <p>🎊 Sounds play when you solve problems</p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
