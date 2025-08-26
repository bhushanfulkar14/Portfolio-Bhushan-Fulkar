import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "Faculty of Engineering and Technology, Wardha",
      duration: "2021 - 2025",
      cgpa: "6.86 / 10",
      description: "Specialized in AI/ML algorithms, data structures, and modern software development practices",
      subjects: ["Machine Learning", "Data Science", "Artificial Intelligence", "Python Programming", "Database Systems", "Web Development"]
    },
    {
      degree: "HSC - New Arts College, Wardha",
      institution: "Maharashtra State Board",
      duration: "2019 - 2021",
      cgpa: "90.83%",
      description: "Science stream with focus on Mathematics, Physics, and Chemistry",
      subjects: ["Mathematics", "Physics", "Chemistry", "Computer Science"]
    },
    {
      degree: "SSC - Vikas Vidyalaya, Wardha",
      institution: "Maharashtra State Board", 
      duration: "2019",
      cgpa: "74.00%",
      description: "Strong foundation in core subjects with emphasis on analytical thinking",
      subjects: ["Mathematics", "Science", "English", "Hindi", "Marathi"]
    }
  ];

  return (
    <section id="education" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Education <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Academic foundation building expertise in AI, Data Science and Technology
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card 
              key={index} 
              className="bg-card/50 backdrop-blur border-primary/20 hover-lift"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="space-y-2">
                    <CardTitle className="text-xl text-primary flex items-center gap-3">
                      <GraduationCap className="w-6 h-6" />
                      {edu.degree}
                    </CardTitle>
                    <p className="text-muted-foreground font-medium">{edu.institution}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-secondary" />
                      <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                        {edu.cgpa}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{edu.description}</p>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-primary">Key Subjects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.subjects.map((subject) => (
                      <Badge 
                        key={subject} 
                        variant="outline" 
                        className="bg-gradient-primary/10 border-primary/30 text-xs hover:bg-gradient-primary/20 transition-all duration-300"
                      >
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Academic Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-primary/10 backdrop-blur border-primary/20 hover-lift text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">4</div>
              <div className="text-sm text-muted-foreground">Years of Study</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-secondary/10 backdrop-blur border-secondary/20 hover-lift text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-secondary mb-2">90.83%</div>
              <div className="text-sm text-muted-foreground">Best Academic Score</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur border-accent/20 hover-lift text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">AI/DS</div>
              <div className="text-sm text-muted-foreground">Specialization</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;