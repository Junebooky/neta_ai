import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Plus, Search, Send, FileImage, Cpu, CheckCircle2, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex h-[calc(100vh-65px)] bg-secondary/10">

      {/* Project Sidebar */}
      <aside className="w-72 border-r bg-background flex flex-col">
        <div className="p-4 border-b space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Projects</h2>
            <Button size="icon" variant="ghost">
              <Plus size={18} />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search projects..." className="pl-9 h-9" />
          </div>
        </div>
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
             <Card className="cursor-pointer border-primary/50 shadow-sm bg-primary/5">
                <CardHeader className="p-3 pb-2">
                   <CardTitle className="text-sm font-medium flex justify-between">
                     Ep. 42: The Awakening
                     <Badge variant="secondary" className="text-[10px]">Active</Badge>
                   </CardTitle>
                   <CardDescription className="text-xs">Last edited 2m ago</CardDescription>
                </CardHeader>
                <CardContent className="p-3 pt-0 text-xs text-muted-foreground flex items-center gap-2">
                   <FileImage size={12} /> 45 Panels
                </CardContent>
             </Card>

             <Card className="cursor-pointer hover:bg-secondary/50 transition-colors">
                <CardHeader className="p-3 pb-2">
                   <CardTitle className="text-sm font-medium">
                     Ep. 41: Cliffhanger
                   </CardTitle>
                   <CardDescription className="text-xs">Published</CardDescription>
                </CardHeader>
             </Card>

             <Card className="cursor-pointer hover:bg-secondary/50 transition-colors">
                <CardHeader className="p-3 pb-2">
                   <CardTitle className="text-sm font-medium">
                     One-shot: Side Story
                   </CardTitle>
                   <CardDescription className="text-xs">Draft</CardDescription>
                </CardHeader>
             </Card>
          </div>
        </ScrollArea>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex gap-4 p-6 overflow-hidden">

        {/* AI Orchestration Chat */}
        <section className="flex-1 flex flex-col rounded-xl border bg-background shadow-sm overflow-hidden max-w-2xl">
          <div className="p-4 border-b flex items-center gap-2">
            <MessageSquare size={18} className="text-primary" />
            <h3 className="font-semibold">AI Orchestration</h3>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {/* User Message */}
              <div className="flex gap-3 justify-end">
                <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg rounded-tr-none text-sm max-w-[80%]">
                  Apply TypeToon Pro Image to the final 4 panels and format for mobile.
                </div>
                <Avatar className="h-8 w-8">
                   <AvatarFallback>ME</AvatarFallback>
                </Avatar>
              </div>

              {/* AI Response */}
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                   <Cpu size={16} />
                </div>
                <div className="space-y-2 max-w-[80%]">
                   <div className="bg-secondary px-4 py-2 rounded-lg rounded-tl-none text-sm">
                      Understood. I've queued the final 4 panels for Pro Image rendering (4K).
                      <br />
                      Formatting output for mobile vertical scroll.
                   </div>
                   {/* Progress Indicator in Chat */}
                   <div className="border rounded-lg p-3 bg-card space-y-2">
                      <div className="flex items-center justify-between text-xs">
                         <span className="font-medium">Deep Thinking Render</span>
                         <span className="text-primary">Processing...</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-primary w-[65%] animate-pulse"></div>
                      </div>
                      <p className="text-[10px] text-muted-foreground">Analyzing semantic depth and lighting consistency...</p>
                   </div>
                </div>
              </div>

            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-secondary/10">
            <div className="relative">
               <Input placeholder="Command the orchestration engine..." className="pr-12" />
               <Button size="icon" className="absolute right-1 top-1 h-7 w-7" variant="ghost">
                 <Send size={14} />
               </Button>
            </div>
          </div>
        </section>

        {/* Deep Thinking Render Preview */}
        <section className="w-80 flex flex-col gap-4">

           <Card className="flex-1 flex flex-col overflow-hidden border-primary/20">
              <CardHeader className="p-4 py-3 bg-primary/5 border-b border-primary/10">
                 <CardTitle className="text-sm flex items-center gap-2">
                    <Cpu size={16} className="text-primary" />
                    Render Queue
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4 flex-1 overflow-auto">

                 <div className="space-y-2">
                    <div className="flex items-start gap-3">
                       <div className="w-16 h-16 bg-slate-200 rounded-md border flex items-center justify-center">
                          <span className="text-xs text-slate-400">Panel 42</span>
                       </div>
                       <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium">Processing...</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                             <Clock size={10} /> 12s remaining
                          </div>
                          <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">Pro Image</Badge>
                       </div>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground bg-secondary/30 p-2 rounded">
                       &gt; Refinement: "Glare on sword" <br/>
                       &gt; Upscaling to 4K...
                    </div>
                 </div>

                 <Separator />

                 <div className="space-y-2 opacity-60">
                    <div className="flex items-start gap-3">
                       <div className="w-16 h-16 bg-slate-100 rounded-md border flex items-center justify-center">
                          <span className="text-xs text-slate-400">Panel 43</span>
                       </div>
                       <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium">Queued</p>
                          <Badge variant="outline" className="text-[10px]">Mobile Format</Badge>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-2 opacity-60">
                    <div className="flex items-start gap-3">
                       <div className="w-16 h-16 bg-slate-100 rounded-md border flex items-center justify-center">
                          <span className="text-xs text-slate-400">Panel 44</span>
                       </div>
                       <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium">Queued</p>
                          <Badge variant="outline" className="text-[10px]">Mobile Format</Badge>
                       </div>
                    </div>
                 </div>

              </CardContent>
           </Card>

           <Card className="h-1/3 border-green-200 bg-green-50/50">
               <CardHeader className="p-4 py-3 border-b border-green-100">
                  <CardTitle className="text-sm text-green-700 flex items-center gap-2">
                     <CheckCircle2 size={16} /> Completed
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                     <div className="h-10 w-10 bg-slate-200 rounded border border-green-200"></div>
                     <div className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground block">Panel 41</span>
                        Exported to PNG
                     </div>
                  </div>
               </CardContent>
           </Card>

        </section>

      </main>
    </div>
  );
}
