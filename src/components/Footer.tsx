import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.getElementById('footer');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  // Show scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const quickLinks = [
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com', color: 'hover:text-purple-400 hover:bg-purple-400/10' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', color: 'hover:text-blue-400 hover:bg-blue-400/10' },
    { name: 'Email', icon: Mail, url: 'mailto:your.email@example.com', color: 'hover:text-green-400 hover:bg-green-400/10' },
  ];

  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'Design', 'UI/UX'];

  return (
    <>
      <footer 
        id="footer"
        className="relative border-t border-border/30 bg-gradient-to-br from-background via-background to-muted/10 overflow-hidden"
      >
        {/* Subtle animated background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-primary/3 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/3 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="py-16 md:py-20">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              
              {/* Main Footer Content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
                
                {/* Brand Section - Simplified */}
                <div className="col-span-1 md:col-span-6">
                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      Your Name
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                      Crafting digital experiences with passion and precision. 
                      Let's create something amazing together.
                    </p>

                    {/* Skills - Minimal Design */}
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-sm font-medium text-muted-foreground border border-border/50 rounded-full hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-default"
                          style={{
                            animationDelay: `${index * 0.1}s`,
                            animation: isVisible ? 'fadeInScale 0.6s ease-out forwards' : 'none',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Links - Clean Design */}
                <div className="col-span-1 md:col-span-3">
                  <h4 className="text-lg font-semibold mb-6 text-foreground">Navigation</h4>
                  <ul className="space-y-3">
                    {quickLinks.map((item, index) => (
                      <li key={item.id}>
                        <button
                          onClick={() => scrollToSection(item.id)}
                          className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 text-left"
                          style={{
                            animationDelay: `${index * 0.1}s`,
                            animation: isVisible ? 'slideInRight 0.6s ease-out forwards' : 'none',
                          }}
                        >
                          {item.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact - Simplified */}
                <div className="col-span-1 md:col-span-3">
                  <h4 className="text-lg font-semibold mb-6 text-foreground">Connect</h4>
                  <div className="space-y-4">
                    <a
                      href="mailto:your.email@example.com"
                      className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1"
                      style={{
                        animation: isVisible ? 'slideInRight 0.6s ease-out forwards' : 'none',
                      }}
                    >
                      your.email@example.com
                    </a>
                    <a
                      href="#"
                      className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1"
                      style={{
                        animationDelay: '0.1s',
                        animation: isVisible ? 'slideInRight 0.6s ease-out forwards' : 'none',
                      }}
                    >
                      Download Resume
                    </a>

                    {/* Social Links - Minimal */}
                    <div className="flex items-center space-x-3 pt-4">
                      {socialLinks.map((social, index) => {
                        const Icon = social.icon;
                        return (
                          <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-2 rounded-full border border-border/50 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 ${social.color}`}
                            aria-label={social.name}
                            style={{
                              animationDelay: `${index * 0.1}s`,
                              animation: isVisible ? 'slideInUp 0.6s ease-out forwards' : 'none',
                            }}
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Bar - Clean */}
              <div className={`border-t border-border/30 pt-8 transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <p className="text-sm text-muted-foreground">
                    © 2025 Your Name. All rights reserved.
                  </p>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>Built with</span>
                    <Heart className="h-4 w-4 text-red-400/60" />
                    <span>using React & TypeScript</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle gradient border */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
      </footer>

      {/* Scroll to Top Button - Refined */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 bg-primary/90 text-primary-foreground rounded-full backdrop-blur-sm border border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Footer;