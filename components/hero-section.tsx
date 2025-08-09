"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ChevronDown, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'

export function HeroSection() {
  const [isDownloading, setIsDownloading] = useState(false)
  const { toast } = useToast()

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDownloadResume = async () => {
    setIsDownloading(true)
    
//     try {
//       // Create a sample resume content (in a real app, you'd have an actual PDF file)
//       const resumeContent = `
// Om Kumar Mishra - Resume

// Contact Information:
// Email: ommishra1449@gmail.com
// GitHub: github.com/Ommishra1221
// LinkedIn: linkedin.com/in/om-mishra-b6677625b

// Education:
// B.Tech in CSE (Data Science)
// GITA Autonomous College, Bhubaneswar (2022–2026)
// CGPA: 8.11 (till 5th semester)

// Higher Secondary Education
// DAV Public School, Phusro (CBSE)
// Percentage: 73.40% (2020–2022)

// Skills:
// Languages: C, C++, Python (Basic)
// Frontend: HTML, CSS, JavaScript, React, Redux, Tailwind CSS
// Backend: Node.js, Express.js
// Databases: MySQL, MongoDB
// Tools: VS Code, Git, GitHub
// Subjects: OOP, DBMS, COA

// Projects:
// 1. E-Commerce Website (React, Node.js, Express.js, MongoDB)
// 2. Personal Tracker (HTML, CSS, JavaScript)
// 3. Food Ordering System (JavaScript - DSA based)

// Achievements:
// - Solved 250+ DSA problems on GeeksforGeeks and LeetCode
//       `

//       // Create and download the file
//       const blob = new Blob([resumeContent], { type: 'text/plain' })
//       const url = window.URL.createObjectURL(blob)
//       const link = document.createElement('a')
//       link.href = url
//       link.download = 'resume/OmkumarMishra.pdf'
//       document.body.appendChild(link)
//       link.click()
//       document.body.removeChild(link)
//       window.URL.revokeObjectURL(url)

//       toast({
//         title: "Resume downloaded!",
//         description: "Thank you for downloading my resume. I look forward to hearing from you!",
//       })
//     } catch (error) {
//       toast({
//         title: "Download failed",
//         description: "Sorry, there was an error downloading the resume. Please try again.",
//         variant: "destructive"
//       })
//     } finally {
//       setIsDownloading(false)
//     }
//   }


  try {
      // Create a link element and trigger download
      const link = document.createElement("a")
      link.href = "/resume/omKumarMishra_resume.pdf" // Path to your resume file
      link.download = "omKumarMishra_resume.pdf"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Optional: Track download analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        ;(window as any).gtag("event", "download", {
          event_category: "Resume",
          event_label: "Hero Section",
        })
      }
    } catch (error) {
      console.error("Error downloading resume:", error)
      // You could show a toast notification here
    } finally {
      // Add a small delay to show the loading state
      setTimeout(() => {
        setIsDownloading(false)
      }, 1000)
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blob"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Om Kumar Mishra
            </span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Full-Stack Web Developer | DSA Enthusiast | Engineering Student
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              onClick={handleDownloadResume}
              disabled={isDownloading}
            >
              {isDownloading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </>
              )}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToProjects}
            >
              <ChevronDown className="mr-2 h-4 w-4" />
              View Projects
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
