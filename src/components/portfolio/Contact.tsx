import { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        "service_d271yyf",     // 🔑 Your Service ID
        "template_cgyj92e",     // 🔑 Your Template ID
        formRef.current!,
        "QPpTq16f38zT_Pq1W"  // 🔑 Your Public Key
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          setLoading(false);
          formRef.current?.reset();
        },
        (error) => {
          console.error(error);
          setStatus("❌ Failed to send. Please try again.");
          setLoading(false);
        }
      );
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "bhushanfulkar7@gmail.com",
      link: "mailto:bhushanfulkar7@gmail.com",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+91 7498050378",
      link: "tel:+917498050378",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "Wardha, Maharashtra",
      link: "#",
    },
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      link: "https://linkedin.com/in/bhushan-fulkar-a9a909268",
      color: "hover:text-blue-500",
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      link: "https://github.com/bhushanfulkar14",
      color: "hover:text-purple-500",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      link: "mailto:bhushanfulkar7@gmail.com",
      color: "hover:text-green-500",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to collaborate? Let's discuss your next project or opportunity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Send Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input name="user_name" placeholder="Your Name" required />
                  <Input type="email" name="user_email" placeholder="Your Email" required />
                </div>
                <Input name="subject" placeholder="Subject" required />
                <Textarea name="message" placeholder="Your Message" rows={6} required />

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-primary hover:scale-105 transition-all duration-300"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>

              {status && (
                <p className="text-center text-sm font-medium text-primary">{status}</p>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center gap-4 p-4 bg-gradient-primary/10 rounded-lg hover:bg-gradient-primary/20 transition-all duration-300 group"
                  >
                    <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <p className="font-medium text-primary">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="bg-card/50 backdrop-blur border-primary/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Follow Me</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 bg-gradient-primary/10 rounded-lg hover:bg-gradient-primary/20 transition-all duration-300 hover:scale-110 ${social.color}`}
                      title={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Message */}
            <Card className="bg-gradient-primary/10 backdrop-blur border-primary/20 hover-lift">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-2 text-primary">
                  Available for Opportunities
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  I'm currently seeking internship and full-time opportunities in AI, Data
                  Science, and Full Stack Development.
                </p>
                <Button
                  className="bg-gradient-secondary hover:scale-105 transition-all duration-300"
                  asChild
                >
                  <a href="mailto:bhushanfulkar7@gmail.com">
                    <Mail className="w-4 h-4 mr-2" />
                    Hire Me
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
