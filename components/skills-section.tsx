"use client"

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Python (Basic)'],
    color: 'bg-red-500/10 text-red-500 border-red-500/20'
  },
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Tailwind CSS'],
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js'],
    color: 'bg-green-500/10 text-green-500 border-green-500/20'
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB'],
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  },
  {
    title: 'Tools',
    skills: ['VS Code', 'Git', 'GitHub'],
    color: 'bg-orange-500/10 text-orange-500 border-orange-500/20'
  },
  {
    title: 'Subjects',
    skills: ['OOP', 'DBMS', 'COA'],
    color: 'bg-pink-500/10 text-pink-500 border-pink-500/20'
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge variant="secondary" className={category.color}>
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
