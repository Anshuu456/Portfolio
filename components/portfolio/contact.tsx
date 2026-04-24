import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "d.srihemanshu06@gmail.com",
    href: "mailto:d.srihemanshu06@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9573764377",
    href: "tel:+919573764377",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hyderabad, India",
    href: null,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "srihemanshu-dulam",
    href: "https://www.linkedin.com/in/srihemanshu-dulam",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {contactInfo.map((item, index) => (
            <Card 
              key={index} 
              className="bg-card border-border/50 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6">
                {item.href ? (
                  <a 
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-start gap-4 group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                        {item.value}
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                      <p className="font-medium text-foreground">{item.value}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild size="lg" className="rounded-full">
            <a href="mailto:d.srihemanshu06@gmail.com">
              <Mail className="w-4 h-4 mr-2" />
              Send me an email
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
