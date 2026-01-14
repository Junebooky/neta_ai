import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, BookOpen, User, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 flex flex-col items-center text-center space-y-8 px-4 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          Type your story, <span className="text-primary">see your Toon</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-[700px]">
          The proprietary AI-native production environment that empowers storytellers.
          Offload technical illustration and focus on narrative depth.
        </p>

        <div className="flex w-full max-w-md items-center space-x-2">
          <Input type="text" placeholder="Start typing your story..." className="h-12 text-lg" />
          <Button size="lg" className="h-12 px-8">Generate</Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 bg-secondary/30">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl border border-border shadow-sm">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold">TypeToon Script-to-Toon</h3>
            <p className="text-muted-foreground">
              Automatically parses raw scripts into detailed, panel-by-panel screenplays.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl border border-border shadow-sm">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User size={24} />
            </div>
            <h3 className="text-xl font-bold">TypeToon Persona ID</h3>
            <p className="text-muted-foreground">
              Dedicated character engine ensuring 99% visual consistency across hundreds of panels.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl border border-border shadow-sm">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold">TypeToon Pro Image</h3>
            <p className="text-muted-foreground">
              High-fidelity model rendering crystal-clear text and assets at up to 4K resolution.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
