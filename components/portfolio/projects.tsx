import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Brain, Activity } from "lucide-react";

const projects = [
  {
    title: "Collaborative Whiteboard",
    date: "Dec 2025 – Jan 2026",
    description: "Developed a real-time collaborative whiteboard where multiple users can draw and edit simultaneously. Used WebSockets for live synchronization of drawings across connected clients. Implemented drawing tools and canvas interactions using HTML Canvas API.",
    tech: ["React", "Node.js", "WebSockets", "HTML Canvas API"],
    icon: Users,
  },
  {
    title: "Predictive Maintenance Using CMAPSS",
    date: "Nov 2025 – Dec 2025",
    description: "Built a multi-phase predictive maintenance pipeline using NASA's CMAPSS dataset to classify degradation stages and forecast Remaining Useful Life (RUL) and Time to Dangerous Stage (TTDS) using ML models.",
    tech: ["Python", "Machine Learning", "CMAPSS Dataset"],
    icon: Activity,
  },
  {
    title: "Diabetes Risk Classification System",
    date: "Jan 2025 – Feb 2025",
    description: "Built an end-to-end ML pipeline for binary classification of diabetes. Conducted EDA and feature selection to identify key predictors like glucose and BMI. Applied cross-validation and grid search for model optimization.",
    tech: ["Python", "scikit-learn", "EDA", "Grid Search"],
    icon: Brain,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in full-stack development and machine learning.
          </p>
        </div>
        
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300 border-border/50 bg-card">
              <CardHeader>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <project.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                        <Calendar className="w-4 h-4" />
                        {project.date}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed mb-4 text-muted-foreground">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
