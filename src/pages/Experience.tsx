import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Freelance Fullstack Developer',
    company: 'Remote',
    period: 'February 2025 - Present',
    description: '',
    achievements: [
      'Developed Telegram bots using Python.',
      'Designed and implemented responsive web applications using Figma, HTML, Tailwind CSS, JavaScript, TypeScript, and React.',
      'Built from scratch a social networking platform and admin panel using Node.js, Express.js, React, and PostgreSQL (Sequelize ORM) — featuring user profiles, posts, messaging, follow/like/block/report functionality, paid features, pagination for optimization, and media uploads (including audio recording, conversion, and compression).',
      'Optimized web app interactions, achieving an Interaction to Next Paint (INP) between 30ms and 60ms during profile and feed loading.',
      'Implemented an analytics dashboard with report generation in XLSX format.',
      'Integrated PayNow for payment processing and Nodemailer for password reset and email verification.',
      'Deployed and maintained the application — initially on Render, later migrated to a VPS for better performance and cost efficiency. Configured NGINX, managed CORS policies and rate limiting, and strengthened security for environment variables and server access.',
      'Administered Ubuntu servers via Linux CLI, deployed and managed files with WinSCP, and managed PostgreSQL databases using PgAdmin.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-5xl md:text-6xl text-white font-bold mb-4 text-center">
            Work{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              Experience
            </span>
          </h2>
          <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
            My professional journey and key contributions
          </p>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="glass-effect rounded-2xl p-6 md:p-8 hover:bg-purple-600/20 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-1 text-white">{exp.title}</h3>
                        <p className="text-purple-300 font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {exp.description && (
                      <p className="text-gray-200 mb-4">{exp.description}</p>
                    )}

                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-purple-300">
                        Key Contributions:
                      </p>
                      <ul className="list-disc list-inside text-gray-200 space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.2 + i * 0.05,
                              duration: 0.4,
                            }}
                            viewport={{ once: true }}
                          >
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
