import { motion } from 'framer-motion';
import img from '../assets/about.jpg';

const About = () => {
  const fadeIn = (direction: 'left' | 'right' | 'up' = 'up', delay = 0) => {
    let x = 0, y = 0;
    if (direction === 'left') x = -30;
    if (direction === 'right') x = 30;
    if (direction === 'up') y = 20;
    return {
      initial: { opacity: 0, x, y },
      whileInView: { opacity: 1, x: 0, y: 0 },
      transition: { delay, duration: 0.6, ease: 'easeOut' },
      viewport: { once: true, amount: 0.3 },
    };
  };

  const highlights = [
    { icon: '🎯', title: '1 Year of practical experience', subtitle: 'Building web applications' },
    { icon: '💡', title: '4+ Projects', subtitle: 'Completed with React, Node.js, PostgreSQL and Sequelize' },
  ];

    const skills = [
    'Eager Learner',
    'Collaborative',
    'Problem Solver',
    'Adaptable',
    'React.js',
    'Tailwind CSS',
    'Node.js / Express',
    'TypeScript',
    'PostgreSQL / MongoDB',
  ];

  return (
    <section id="about" className="py-24 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto min-h-[80vh] p-4">

        <motion.h2
          {...fadeIn('up')}
          className="text-5xl md:text-6xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-700"
        >
          About <span className="text-white">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            {...fadeIn('left', 0.2)}
            className="glass-effect h-full border border-slate-50/20 bg-gradient-to-r from-purple-700/40 to-blue-600/30 p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-300"
          >
            <img
              src={img}
              alt="Professional developer workspace"
              className="w-full h-64 object-cover rounded-2xl mb-6 hover:scale-105 transition-transform duration-300"
            />

            <div className="space-y-5">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  {...fadeIn('up', 0.3 + idx * 0.1)}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-600/20 transition-colors duration-300"
                >
                  <div className="w-14 h-14 flex-shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-gray-300">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>


          <motion.div {...fadeIn('right', 0.4)} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm an enthusiastic Fullstack Developer with a strong foundation in modern web applications. I started my journey creating simple web pages and later built mobile games using Unity. Today, I focus on creating high-quality web applications that are both engaging and functional.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I have hands-on experience with React, Node.js, and database technologies, focusing on responsive UIs and robust backend systems. Writing clean, maintainable code and following best practices is my priority.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I actively seek challenges and opportunities to expand my skills—whether diving into new frameworks, contributing to team projects, or participating in developer communities.
            </p>

            <motion.div {...fadeIn('up', 0.5)} className="flex flex-wrap gap-3 pt-4">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 border border-slate-50/20 rounded-full glass-effect text-sm text-white font-medium bg-gradient-to-r from-purple-700/40 to-blue-600/30 hover:from-purple-500/50 hover:to-blue-500/50 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
