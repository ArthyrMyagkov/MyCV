
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Button from '../components/button';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.8 },
  });

  const socialLinks = [
    { icon: <Github className="w-6 h-6" />, label: 'GitHub', href: 'https://github.com/ArthyrMyagkov' },
    { icon: <Linkedin className="w-6 h-6" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/artur-miahkyi-3a8805134' },
    { icon: <Mail className="w-6 h-6" />, label: 'Email', href: 'mailto:artur.global.biz@gmail.com' },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 bg-slate-900">

      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/20 pointer-events-none" />

      <motion.div {...fadeUp(0)} className="text-center z-10 max-w-4xl mx-auto">

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-1 shadow-lg">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
              <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                AM
              </span>
            </div>
          </div>
        </motion.div>


        <motion.h1 {...fadeUp(0.4)} className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
          Artur Miahkyi
        </motion.h1>


        <motion.p {...fadeUp(0.6)} className="text-2xl md:text-3xl text-purple-300 mb-6">
          Fullstack Software Developer
        </motion.p>

        <motion.p {...fadeUp(0.8)} className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Enthusiastic Fullstack Developer eager to build impactful web applications and contribute to innovative projects.
        </motion.p>

        <motion.div {...fadeUp(1)} className="flex gap-6 justify-center mb-12">
          {socialLinks.map((item, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="icon"
              aria-label={item.label}
              onClick={() => window.open(item.href, '_blank', 'noopener,noreferrer')}
              className="
                rounded-full 
                w-12 h-12 
                flex items-center justify-center 
                bg-gradient-to-tr from-purple-500 to-blue-500 
                text-white 
                shadow-lg 
                hover:scale-110 transform transition-all duration-300 
                hover:shadow-2xl hover:brightness-110 
                backdrop-blur-sm
              "
            >
              {item.icon}
            </Button>
          ))}
        </motion.div>

        <motion.div {...fadeUp(1.2)} className="flex justify-center mt-4">
          <Button
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 md:py-6 text-lg rounded-full shadow-lg transition-all hover:scale-105"
          >
            Get In Touch
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        onClick={()=>scrollToSection('about')}
        transition={{ delay: 1.4, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-purple-400 cursor-pointer"
      >
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
