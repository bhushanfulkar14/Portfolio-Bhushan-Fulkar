import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const skills = [
    "HTML", "CSS", "JavaScript", "Python", "Bootstrap", "Tailwind CSS",
    "React.js", "Node.js", "Express.js", "MongoDB", "SQL", "Git & GitHub",
    "Power BI", "Machine Learning", "Responsive Design", "REST APIs"
  ];

  const languages = ["English", "Hindi", "Marathi"];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about technology and innovation, I'm dedicated to creating impactful solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Professional Summary */}
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Professional Summary</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I am a motivated and detail-oriented engineering student specializing in Artificial Intelligence 
                  and Data Science with hands-on experience in MEAN stack development. I excel at building responsive, 
                  performant, and accessible web applications, and I'm passionate about solving real-world problems 
                  through scalable software solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((language) => (
                    <Badge 
                      key={language} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary border-primary/20"
                    >
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-6 text-primary">Technical Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="bg-gradient-primary/10 border-primary/30 hover:bg-gradient-primary/20 transition-all duration-300 hover:scale-105"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-primary/10 backdrop-blur border-primary/20 hover-lift text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">5+</div>
                  <div className="text-sm text-muted-foreground">Certifications</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-secondary/10 backdrop-blur border-secondary/20 hover-lift text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-secondary mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;