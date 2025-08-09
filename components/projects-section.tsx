"use client"

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const projects = [
  {
    title: 'E-Commerce Website',
    description: 'Built a responsive platform with user/admin roles, JWT auth, REST APIs, Cloudinary, and an admin dashboard.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Ommishra1221/ecommerce',
    demo: 'https://frontend-wine-seven-27.vercel.app/',
    image: '/ecommerce.png?height=200&width=400'
  },
  {
    title: 'Personal Tracker',
    description: 'Minimalist app for to-do, gratitude, quotes, and productivity tracking with local storage.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Ommishra1221/personal_tracker',
    demo: 'https://personal-tracker-hazel.vercel.app/',
    image: '/personal_tracker.png?height=200&width=400'
  },
  {
    title: 'Food Ordering System',
    description: 'Browser-based interface with cart, receipt generation, and menu management using arrays/objects.',
    techStack: ['JavaScript (DSA based)'],
    github: 'https://github.com/Ommishra1221/food_ordering-DSA_Based',
    demo: '#',
    image: '/food_ordering.png?height=200&width=400'
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    <Button size="sm" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
