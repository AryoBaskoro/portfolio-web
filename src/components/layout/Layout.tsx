import { useState, useEffect } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import IntroSection from '@/pages/sections/IntroSection';
import ExperienceSection from '@/pages/sections/ExperienceSection';

// Section components (you would create these)
const Home = () => (
  <section id="home" className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-6">
      <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
        Your Name
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
        Full Stack Developer & Designer
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <button 
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
        >
          View My Work
        </button>
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-3 border border-border rounded-full hover:bg-accent transition-all duration-300 transform hover:scale-105"
        >
          Get In Touch
        </button>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="min-h-screen flex items-center py-20">
    <div className="container mx-auto max-w-4xl px-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">About Me</h2>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm a passionate full-stack developer with a love for creating beautiful, 
            functional, and user-centered digital experiences.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With expertise in modern web technologies, I bring ideas to life 
            through clean code and thoughtful design.
          </p>
        </div>
        <div className="bg-accent/20 rounded-2xl p-8 h-64 flex items-center justify-center">
          <span className="text-muted-foreground">Your Photo Here</span>
        </div>
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="min-h-screen flex items-center py-20">
    <div className="container mx-auto max-w-6xl px-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((project) => (
          <div 
            key={project}
            className="group bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
          >
            <div className="bg-accent/20 rounded-xl h-48 mb-4 flex items-center justify-center">
              <span className="text-muted-foreground">Project {project}</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Project Title {project}</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Description of the project and technologies used.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">React</span>
              <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">TypeScript</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="min-h-screen flex items-center py-20">
    <div className="container mx-auto max-w-4xl px-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Experience</h2>
      <div className="space-y-8">
        {[1, 2, 3].map((exp) => (
          <div 
            key={exp}
            className="group border-l-2 border-primary/20 pl-8 relative hover:border-primary/50 transition-all duration-300"
          >
            <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full group-hover:scale-125 transition-transform duration-300" />
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-semibold mb-2">Job Title {exp}</h3>
              <p className="text-primary mb-2">Company Name • 2022 - 2024</p>
              <p className="text-muted-foreground">
                Description of responsibilities and achievements in this role.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="min-h-screen flex items-center py-20">
    <div className="container mx-auto max-w-2xl px-4 text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's Work Together</h2>
      <p className="text-xl text-muted-foreground mb-12">
        I'm always interested in new opportunities and exciting projects.
      </p>
      <div className="space-y-6">
        <a 
          href="mailto:your.email@example.com"
          className="inline-flex items-center space-x-3 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
        >
          <span>your.email@example.com</span>
        </a>
        <div className="flex justify-center space-x-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
            LinkedIn
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
            GitHub
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
            Twitter
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Layout = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/98 to-muted/20 text-foreground relative overflow-x-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <Navbar activeSection={activeSection} />
      
      {/* Main Content - Single Page with Sections */}
      <main >
        <IntroSection />
        <ExperienceSection />
        {/* <Home />
        <About />
        <Projects />
        <Experience />
        <Contact /> */}
      </main>

      <Footer />
      
      {/* Custom CSS for animations */}
      <style jsx>{`
        html {
          scroll-behavior: smooth;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Layout;