"use client"

import { motion } from 'framer-motion'
import { ExternalLink, Trophy, Code } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function DSASection() {
  return (
    <section id="dsa" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">DSA & Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-purple-500/20 p-4 rounded-full">
                    <Trophy className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">Problem Solving Journey</h3>
                  <p className="text-lg text-muted-foreground">
                    Solved <span className="font-bold text-purple-500">350+</span> DSA problems across multiple platforms
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full h-auto p-6 flex flex-col items-center space-y-2"
                      asChild
                    >
                      <a href="https://www.geeksforgeeks.org/user/ommishr4xo6/" target="_blank" rel="noopener noreferrer">
                        <Code className="h-8 w-8 text-green-500" />
                        <span className="font-semibold">GeeksforGeeks</span>
                        <span className="text-sm text-muted-foreground">View Profile</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full h-auto p-6 flex flex-col items-center space-y-2"
                      asChild
                    >
                      <a href="https://leetcode.com/Ommishra1221" target="_blank" rel="noopener noreferrer">
                        <Code className="h-8 w-8 text-orange-500" />
                        <span className="font-semibold">LeetCode</span>
                        <span className="text-sm text-muted-foreground">View Profile</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </motion.div>

                  
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
