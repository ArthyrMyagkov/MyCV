import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=" border-t border-slate-50/30 bg-slate-900 bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/20 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

        <div className="text-center md:text-left">
          <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400  to-purple-500 mb-2">
            Artur Miahkyi
          </p>
          <p className="text-gray-300">Fullstack Software Developer</p>
        </div>

        <motion.div
                  initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        
        className="flex gap-4">
          {[
            { icon: <Github className="w-5 h-5 text-white" />, label: 'GitHub', href: 'https://github.com/ArthyrMyagkov' },
            { icon: <Linkedin className="w-5 h-5 text-white" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/artur-miahkyi-3a8805134' },
            { icon: <Mail className="w-5 h-5 text-white" />, label: 'Email', href: 'artur.global.biz@gmail.com' },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              aria-label={item.label}
              className="w-10 h-10 rounded-full glass-effect flex items-center justify-center transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-700 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.icon}
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
                initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
       className="mt-8 pt-8 border-t border-slate-800 text-center">
        <p className="text-gray-400 text-sm">
          © {currentYear} Artur Miahkyi. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
