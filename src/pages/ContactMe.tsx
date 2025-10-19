import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const contacts = [
    { icon: <Mail className="w-6 h-6 text-white" />, title: 'Email', value: 'artur.global.biz@gmail.com' },
    { icon: <Phone className="w-6 h-6 text-white" />, title: 'Phone', value: '+48 506 296 076' },
    { icon: <MapPin className="w-6 h-6 text-white" />, title: 'Location', value: 'Wrocław, Poland' },
  ];

  const highlights = [
    'Dedicated to continuous learning',
    'Foundational knowledge in React, Node.js, Express.js, and databases',
    'Knowledge of modern web development practices',
    'Experienced in building fullstack applications',
    'Committed to clean and efficient code',
    'Team player with strong communication skills',
  ];

  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gradient-to-b from-slate-900 via-slate-900 to-purple-900"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            Get In <span className="text-indigo-400">Touch</span>
          </h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            Ready to build something great together? Let's connect!
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {contacts.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-col items-center p-6 bg-gray-800/70 rounded-2xl shadow-lg hover:shadow-indigo-500/50 transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <p className="font-semibold text-white mb-1">{item.title}</p>
                <p className="text-gray-300">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-gray-800/70 rounded-2xl p-8 text-left sm:text-center"
          >
            <h4 className="font-semibold mb-6 text-white text-xl sm:text-2xl">
              Why Work With Me?
            </h4>
            <ul className="space-y-3 text-gray-300">
              {highlights.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 justify-center sm:justify-start"
                >
                  <span className="text-indigo-400 mt-1 text-lg">✓</span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
