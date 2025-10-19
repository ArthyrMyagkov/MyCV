import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React', level: 75 },
      { name: 'TypeScript', level: 70 },
      { name: 'Next.js', level: 25 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Vue.js', level: 40 },
      { name: 'Responsive Design', level: 80 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express', level: 75 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 35 },
      { name: 'REST APIs', level: 70 },
      { name: 'Sequelize ORM', level: 80 },
    ],
  },
  {
    title: 'Tools & Concepts',
    icon: '🚀',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'Docker (Basics)', level: 35 },
      { name: 'Basic AWS', level: 20 },
      { name: 'Agile Methodologies', level: 70 },
      { name: 'Problem Solving', level: 80 },
      { name: 'Server Management', level: 65 },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-4 flex flex-col items-center justify-center bg-slate-900 min-h-[100vh] bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/20"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-center bg-clip-text text-white bg-gradient-to-r from-purple-400 to-blue-700">
            Technical <span className="text-transparent">Skills</span>
          </h2>
          <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
            My current technical expertise and areas of focus
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="bg-gradient-to-r from-slate-800/40 to-purple-700/20 border-slate-50/30 border-1 rounded-2xl p-6 hover:bg-purple-700/20 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-700 flex items-center justify-center text-2xl">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        duration: 0.5,
                      }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-200">
                          {skill.name}
                        </span>
                        <span className="text-sm text-purple-400 font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            duration: 1,
                          }}
                          viewport={{ once: true }}
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-700 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
