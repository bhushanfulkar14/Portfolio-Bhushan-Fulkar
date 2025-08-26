import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Brain, BarChart3, ShoppingCart, TrendingUp, Home, Activity } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Indian Sign Language Detection",
      description: "Built a real-time model to detect and classify ISL alphabets from webcam input using CNN. Achieved high accuracy in gesture recognition with TensorFlow and OpenCV.",
      tech: ["Python", "TensorFlow", "OpenCV", "CNN", "Computer Vision"],
      icon: <Brain className="w-6 h-6" />,
      github: "https://github.com/bhushanfulkar14/Indaian-Sign-Language-detection",
      demo: "#",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Shopnow - eCommerce Platform",
      description: "Developed full-stack eCommerce app with cart, secure login, checkout and admin dashboard using MEAN stack. Implemented secure payment gateway integration.",
      tech: ["MongoDB", "Express", "React", "Node.js", "JavaScript"],
      icon: <ShoppingCart className="w-6 h-6" />,
      github: "https://github.com/bhushanfulkar14",
      demo: "#",
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Student Result Analysis Using Python",
      description: "Comprehensive data analysis system for student performance evaluation. Features advanced statistical analysis, visualization dashboards, and predictive modeling for academic insights.",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "NumPy", "Jupyter"],
      icon: <BarChart3 className="w-6 h-6" />,
      github: "https://github.com/bhushanfulkar14/Student-result-analyis-using-python",
      demo: "#",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "Blinkit Data Analysis Using Power BI",
      description: "Interactive Power BI dashboard analyzing Blinkit's sales performance, customer behavior, and market trends. Provides actionable insights for business optimization.",
      tech: ["Power BI", "DAX", "SQL", "Data Modeling", "Excel"],
      icon: <TrendingUp className="w-6 h-6" />,
      github: "https://github.com/bhushanfulkar14/Blinkit-data-Analysis-using-Power-BI",
      demo: "#",
      gradient: "from-yellow-500 to-orange-600"
    },
    {
      title: "SmartHomeoAssist",
      description: "AI-Powered diagnosis support system for homeopathy. Features intelligent symptom analysis, remedy suggestions, and patient management with machine learning algorithms.",
      tech: ["Python", "Machine Learning", "Flask", "AI", "NLP", "Healthcare"],
      icon: <Activity className="w-6 h-6" />,
      github: "https://github.com/bhushanfulkar14/homeopathy-ai-helper",
      demo: "#",
      gradient: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Showcasing innovative solutions across AI, web development, and data analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="bg-card/50 backdrop-blur border-primary/20 hover-lift group overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="relative">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {project.icon}
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    size="sm" 
                    className="bg-gradient-primary hover:scale-105 transition-all duration-300"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300"
                    asChild
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;