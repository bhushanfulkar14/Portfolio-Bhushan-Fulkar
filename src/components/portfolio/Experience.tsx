import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Web Development Intern",
      company: "SS Infotech, Nagpur",
      duration: "June 2024 - Dec 2024",
      location: "Nagpur, Maharashtra",
      description: "Developed real-time UI with React.js and Tailwind CSS. Integrated Node.js APIs for dynamic components. Improved mobile UX with responsive layouts.",
      achievements: [
        "Built responsive web applications using React.js and Tailwind CSS",
        "Integrated RESTful APIs for seamless data flow",
        "Improved mobile user experience with responsive design",
        "Collaborated with senior developers on live projects"
      ],
      skills: ["React.js", "Node.js", "Tailwind CSS", "JavaScript", "REST APIs"]
    }
  ];

  const certifications = [
    "IBM Full Stack Software Developer",
    "IBM Data Analyst",
    "Software Testing",
    "SQL Data Computing",
    "Google Cloud Career Readiness Track"
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional journey and continuous learning achievements
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-primary mb-6">Professional Experience</h3>
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl text-primary">{exp.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{exp.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-primary">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="bg-primary/10 text-primary text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-primary mb-6">Certifications</h3>
            
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Professional Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {certifications.map((cert, index) => (
                    <div 
                      key={cert} 
                      className="flex items-center gap-3 p-3 bg-gradient-primary/10 rounded-lg hover:bg-gradient-primary/20 transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Notable Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Secured 3rd position in Technovation 2023 finale</p>
                    <p className="text-sm text-muted-foreground">IEEE Bombay Section at Shri Jivani College of Engineering, Koparagon</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Completed IBM certified Full Stack Developer Data Analyst courses</p>
                    <p className="text-sm text-muted-foreground">Advanced training in modern web technologies and data analysis</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;