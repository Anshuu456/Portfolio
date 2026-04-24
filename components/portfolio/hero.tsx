"use client";

import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 py-20 relative">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
            Full-Stack Developer & ML Enthusiast
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight text-balance">
          Sri Hemanshu
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto text-pretty">
          Building modern web applications and intelligent systems. Passionate about creating 
          seamless user experiences and solving complex problems with machine learning.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-10 text-muted-foreground text-sm">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Hyderabad, India
          </span>
          <span className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            d.srihemanshu06@gmail.com
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="rounded-full">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <a href="https://www.linkedin.com/in/srihemanshu-dulam" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <a href="#contact">
              <Mail className="w-4 h-4 mr-2" />
              Contact Me
            </a>
          </Button>
        </div>
      </div>
      
      <a 
        href="#projects" 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Scroll to projects"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
}
