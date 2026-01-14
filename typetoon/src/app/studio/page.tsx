import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Brush, Box, Globe, ChevronRight, Layers, User, Settings, Download } from "lucide-react";

export default function StudioPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-65px)]"> {/* Adjust for Navbar height */}

      {/* Studio Top Bar */}
      <header className="h-14 border-b bg-background flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-lg">TypeToon Studio</span>
          <Separator orientation="vertical" className="h-6 mx-2" />
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            <Globe size={14} className="text-primary" />
            <span>Real-time Grounding: <span className="text-green-600 font-medium">Active</span></span>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <span className="text-xs text-muted-foreground">Auto-saved 2m ago</span>
           <Button size="sm" className="bg-primary hover:bg-primary/90">
             Finish Render
           </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left Toolbar */}
        <aside className="w-16 border-r bg-background flex flex-col items-center py-4 gap-6 shrink-0">
          <div className="flex flex-col gap-4">
             <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" title="SmartBrush">
               <Brush className="h-5 w-5 text-muted-foreground" />
             </Button>
             <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" title="3D Posing Studio">
               <Box className="h-5 w-5 text-muted-foreground" />
             </Button>
             <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" title="Layers">
               <Layers className="h-5 w-5 text-muted-foreground" />
             </Button>
          </div>
          <div className="mt-auto">
             <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
               <Settings className="h-5 w-5 text-muted-foreground" />
             </Button>
          </div>
        </aside>

        {/* Center Workspace (Canvas) */}
        <main className="flex-1 bg-secondary/10 relative flex flex-col items-center">
          <ScrollArea className="h-full w-full max-w-3xl border-x bg-white shadow-sm">
            <div className="p-8 space-y-8 min-h-[1000px]">
               {/* Mock Panels */}
               <div className="aspect-[4/3] w-full bg-slate-100 rounded-lg border border-dashed border-slate-300 flex items-center justify-center relative group">
                  <p className="text-muted-foreground">Panel 1: Introduction</p>
                  <Button variant="secondary" className="absolute opacity-0 group-hover:opacity-100 transition-opacity">Edit Panel</Button>
               </div>

               <div className="aspect-[4/5] w-full bg-slate-100 rounded-lg border border-dashed border-slate-300 flex items-center justify-center relative group">
                  <p className="text-muted-foreground">Panel 2: Character Focus</p>
                  <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded text-xs shadow-sm text-primary font-medium">
                    Pro Image Rendered (4K)
                  </div>
               </div>

               <div className="aspect-[16/9] w-full bg-slate-100 rounded-lg border border-dashed border-slate-300 flex items-center justify-center relative group">
                  <p className="text-muted-foreground">Panel 3: Action Sequence</p>
               </div>
            </div>
          </ScrollArea>
        </main>

        {/* Right Sidebar (Semantic Canvas & Properties) */}
        <aside className="w-80 border-l bg-background shrink-0 flex flex-col">
          <div className="p-4 border-b">
            <h3 className="font-semibold mb-1">Semantic Canvas</h3>
            <p className="text-xs text-muted-foreground">Select objects to edit properties</p>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">

              {/* Character Identity */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <User size={14} /> Persona ID
                  </h4>
                  <Badge variant="outline" className="text-[10px]">Active</Badge>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg border bg-card">
                  <Avatar className="h-10 w-10 rounded-md border">
                    <AvatarFallback>MC</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Main Character</p>
                    <p className="text-xs text-muted-foreground truncate">Outfit: Battle Gear V2</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronRight size={14} />
                  </Button>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg border bg-card/50">
                  <Avatar className="h-10 w-10 rounded-md border">
                    <AvatarFallback>R</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Rival</p>
                    <p className="text-xs text-muted-foreground truncate">Outfit: Standard</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                     <ChevronRight size={14} />
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Object Properties */}
              <div className="space-y-3">
                 <h4 className="text-sm font-medium">Selected Object</h4>
                 <div className="p-4 rounded-lg bg-secondary/20 border border-dashed text-center">
                   <p className="text-sm text-muted-foreground">No element selected</p>
                 </div>
              </div>

              <Separator />

              {/* Scene Settings */}
              <div className="space-y-3">
                 <h4 className="text-sm font-medium">Scene Context</h4>
                 <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 border rounded bg-card text-xs">
                       <span className="text-muted-foreground block mb-1">Time</span>
                       Night
                    </div>
                    <div className="p-2 border rounded bg-card text-xs">
                       <span className="text-muted-foreground block mb-1">Weather</span>
                       Rain (Heavy)
                    </div>
                 </div>
              </div>

            </div>
          </ScrollArea>
        </aside>

      </div>
    </div>
  );
}
