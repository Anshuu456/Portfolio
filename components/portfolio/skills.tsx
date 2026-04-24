import { Badge } from "@/components/ui/badge";
import { Code2, Palette, BrainCircuit } from "lucide-react";

const skillCategories = [
  {
    title: "Programming & Web",
    icon: Code2,
    skills: ["C", "C++", "Java", "JavaScript", "HTML5", "CSS3", "React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Design Tools",
    icon: Palette,
    skills: ["Figma", "Adobe"],
  },
  {
    title: "Domains",
    icon: BrainCircuit,
    skills: ["Machine Learning", "Data Analysis"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-card rounded-xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex} 
                    variant="outline"
                    className="bg-background hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
