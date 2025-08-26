// import { Button } from "@/components/ui/button";
// import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

// const Hero = () => {
//   return (
//     <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
//       {/* Background decoration */}
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 animate-pulse"></div>
      
//       <div className="container mx-auto text-center z-10">
//         <div className="animate-slide-up">
//           {/* Profile Image */}
//           <div className="w-32 h-32 mx-auto mb-8 relative">
//             <div className="w-full h-full rounded-full bg-gradient-primary animate-glow flex items-center justify-center text-4xl font-bold text-primary-foreground">
//               BF
//             </div>
//             <div className="absolute -inset-2 rounded-full bg-gradient-primary opacity-30 animate-float"></div>
//           </div>

//           {/* Name and Title */}
//           <h1 className="text-5xl md:text-7xl font-bold mb-4">
//             <span className="gradient-text">Bhushan Narendra</span>
//             <br />
//             <span className="text-foreground">Fulkar</span>
//           </h1>

//           <p className="text-xl md:text-2xl text-muted-foreground mb-6">
//             AI & Data Science Engineer | Full Stack Developer
//           </p>

//           <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
//             Motivated engineering student specializing in Artificial Intelligence and Data Science 
//             with hands-on experience in MEAN stack development. Passionate about solving real-world 
//             problems through scalable software solutions.
//           </p>

//           {/* Contact Info */}
//           <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
//             <div className="flex items-center gap-2 bg-card/50 backdrop-blur px-3 py-2 rounded-lg">
//               <Mail className="w-4 h-4 text-primary" />
//               <span>bhushanfulkar@gmail.com</span>
//             </div>
//             <div className="flex items-center gap-2 bg-card/50 backdrop-blur px-3 py-2 rounded-lg">
//               <Phone className="w-4 h-4 text-primary" />
//               <span>+91 7498050378</span>
//             </div>
//             <div className="flex items-center gap-2 bg-card/50 backdrop-blur px-3 py-2 rounded-lg">
//               <MapPin className="w-4 h-4 text-primary" />
//               <span>Wardha, Maharashtra</span>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-wrap justify-center gap-4">
//             <Button 
//               asChild
//               size="lg" 
//               className="bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-glow"
//             >
//               <a
//                 href="https://drive.google.com/file/d/1CL9eQZYFe7CTKahvIvQsjaSLtDjktY5G/view?usp=sharing"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center"
//               >
//                 <Download className="w-5 h-5 mr-2" />
//                 Download Resume
//               </a>
//             </Button>
            
//             <Button 
//   asChild
//   variant="outline" 
//   size="lg"
//   className="border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300"
// >
//   <a
//     href="mailto:bhushanfulkar@gmail.com"
//     className="flex items-center"
//   >
//     <Mail className="w-5 h-5 mr-2" />
//     Contact Me
//   </a>
// </Button>

//           </div>

//           {/* Social Links */}
//           <div className="flex justify-center gap-4 mt-8">
//             <a
//               href="https://linkedin.com/in/bhushan-fulkar-a9a909268"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="p-3 bg-card hover:bg-primary transition-colors duration-300 rounded-full hover-lift"
//             >
//               <Linkedin className="w-6 h-6" />
//             </a>
//             <a
//               href="https://github.com/bhushanfulkar14"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="p-3 bg-card hover:bg-primary transition-colors duration-300 rounded-full hover-lift"
//             >
//               <Github className="w-6 h-6" />
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//         <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../../image/photo.jpg"
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const leftToRight = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

const rightToLeft = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      ></motion.div>

      <motion.div
        className="container mx-auto text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Image from left */}
        <motion.div variants={leftToRight}>
          <motion.div
            className="w-32 h-32 mx-auto mb-8 relative"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-full h-full rounded-full bg-gradient-primary animate-glow flex items-center justify-center text-4xl font-bold text-primary-foreground">
              <img src={logo} alt="" className="w-full h-full rounded-full bg-gradient-primary animate-glow flex items-center justify-center text-4xl font-bold text-primary-foreground" />
            </div>
            <div className="absolute -inset-2 rounded-full bg-gradient-primary opacity-30 animate-float"></div>
          </motion.div>
        </motion.div>

        {/* Name and Title from right */}
        <motion.h1 className="text-5xl md:text-7xl font-bold mb-4" variants={rightToLeft}>
          <span className="gradient-text">Bhushan Narendra</span>
          <br />
          <span className="text-foreground">Fulkar</span>
        </motion.h1>

        <motion.p className="text-xl md:text-2xl text-muted-foreground mb-6" variants={leftToRight}>
          AI & Data Science Engineer | Full Stack Developer
        </motion.p>

        <motion.p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" variants={rightToLeft}>
          Motivated engineering student specializing in Artificial Intelligence and Data Science
          with hands-on experience in MEAN stack development. Passionate about solving real-world
          problems through scalable software solutions.
        </motion.p>

        {/* Contact Info alternating */}
        <motion.div className="flex flex-wrap justify-center gap-4 mb-8 text-sm" variants={containerVariants}>
          {[{ icon: Mail, text: "bhushanfulkar@gmail.com" }, { icon: Phone, text: "+91 7498050378" }, { icon: MapPin, text: "Wardha, Maharashtra" }].map((item, index) => (
            <motion.div
              key={index}
              variants={index % 2 === 0 ? leftToRight : rightToLeft}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 bg-card/50 backdrop-blur px-3 py-2 rounded-lg shadow-md"
            >
              <item.icon className="w-4 h-4 text-primary" />
              <span>{item.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div className="flex flex-wrap justify-center gap-4" variants={containerVariants}>
          <motion.div variants={leftToRight}>
            <Button
              asChild
              size="lg"
              className="bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-glow"
            >
              <a
                href="https://drive.google.com/file/d/1CL9eQZYFe7CTKahvIvQsjaSLtDjktY5G/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div variants={rightToLeft}>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300"
            >
              <a href="mailto:bhushanfulkar@gmail.com" className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Contact Me
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Social Links alternating */}
        <motion.div className="flex justify-center gap-4 mt-8" variants={containerVariants}>
          {[{ icon: Linkedin, link: "https://linkedin.com/in/bhushan-fulkar-a9a909268" }, { icon: Github, link: "https://github.com/bhushanfulkar14" }].map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={index % 2 === 0 ? leftToRight : rightToLeft}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-card hover:bg-primary transition-colors duration-300 rounded-full shadow-md"
            >
              <item.icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
