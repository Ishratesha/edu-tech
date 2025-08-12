"use client"

import type React from "react"
import { motion } from "framer-motion" // Import motion from framer-motion

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Users, Star, Menu, X, Play, Calendar, Award, Globe } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function EducationalPlatform() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const courses = [
    {
      id: 1,
      title: "Complete Web Development",
      description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch",
      image: "/placeholder.svg?height=200&width=300",
      price: "$99",
      originalPrice: "$199",
      duration: "40 hours",
      students: "2,847",
      rating: 4.8,
      level: "Beginner",
    },
    {
      id: 2,
      title: "Data Science with Python",
      description: "Master data analysis, machine learning, and visualization",
      image: "/placeholder.svg?height=200&width=300",
      price: "$129",
      originalPrice: "$249",
      duration: "60 hours",
      students: "1,923",
      rating: 4.9,
      level: "Intermediate",
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Build iOS and Android apps with React Native",
      image: "/placeholder.svg?height=200&width=300",
      price: "$149",
      originalPrice: "$299",
      duration: "50 hours",
      students: "1,456",
      rating: 4.7,
      level: "Intermediate",
    },
    {
      id: 4,
      title: "UI/UX Design Fundamentals",
      description: "Learn design principles, Figma, and user research",
      image: "/placeholder.svg?height=200&width=300",
      price: "$89",
      originalPrice: "$179",
      duration: "35 hours",
      students: "3,201",
      rating: 4.6,
      level: "Beginner",
    },
  ]

  const bootcamps = [
    {
      id: 1,
      title: "Full-Stack Developer Bootcamp",
      description: "Intensive 12-week program to become a professional developer",
      image: "/placeholder.svg?height=250&width=400",
      price: "$2,999",
      originalPrice: "$4,999",
      duration: "12 weeks",
      startDate: "March 15, 2024",
      format: "Live Online",
      placement: "95%",
    },
    {
      id: 2,
      title: "Data Science Bootcamp",
      description: "Transform into a data scientist with hands-on projects",
      image: "/placeholder.svg?height=250&width=400",
      price: "$3,499",
      originalPrice: "$5,999",
      duration: "16 weeks",
      startDate: "April 1, 2024",
      format: "Hybrid",
      placement: "92%",
    },
    {
      id: 3,
      title: "Cybersecurity Bootcamp",
      description: "Learn ethical hacking and security fundamentals",
      image: "/placeholder.svg?height=250&width=400",
      price: "$2,799",
      originalPrice: "$4,499",
      duration: "10 weeks",
      startDate: "March 22, 2024",
      format: "Live Online",
      placement: "88%",
    },
  ]

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email.trim())
  }

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset previous status
    setSubmitStatus({ type: null, message: "" })

    // Validate email
    if (!email.trim()) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your email address",
      })
      return
    }

    if (!validateEmail(email)) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid email address",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simulate random success/failure for demo
      const isSuccess = Math.random() > 0.3

      if (isSuccess) {
        setSubmitStatus({
          type: "success",
          message: "Successfully subscribed! Check your email for confirmation.",
        })
        setEmail("") // Clear form on success
      } else {
        throw new Error("Subscription failed")
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">TechWorld with Ishrat</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#courses" className="text-sm font-medium hover:text-primary transition-colors">
              Courses
            </Link>
            <Link href="#bootcamps" className="text-sm font-medium hover:text-primary transition-colors">
              Bootcamps
            </Link>
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button size="sm">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="container py-4 space-y-4">
              <Link href="#courses" className="block text-sm font-medium hover:text-primary transition-colors">
                Courses
              </Link>
              <Link href="#bootcamps" className="block text-sm font-medium hover:text-primary transition-colors">
                Bootcamps
              </Link>
              <Link href="#about" className="block text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#contact" className="block text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button size="sm">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Banner Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="container relative px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div className="space-y-8" initial="hidden" animate="visible" variants={containerVariants}>
              <motion.div variants={textVariants}>
                <Badge variant="secondary" className="w-fit">
                  🚀 New Bootcamp Starting Soon
                </Badge>
              </motion.div>
              <motion.h1 variants={textVariants} className="text-4xl lg:text-6xl font-bold tracking-tight">
                Learn Skills That <span className="text-primary">Matter</span>
              </motion.h1>
              <motion.p variants={textVariants} className="text-xl text-muted-foreground max-w-[600px]">
                Join thousands of students who have transformed their careers with our expert-led courses and intensive
                bootcamps.
              </motion.p>
              <motion.div variants={textVariants} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8">
                  <Play className="mr-2 h-5 w-5" />
                  Start Learning
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  View Courses
                </Button>
              </motion.div>
              <motion.div variants={textVariants} className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>50,000+ Students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.8/5 Rating</span>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="relative"
            >
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Students learning online"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Certificate Ready</p>
                    <p className="text-xs text-muted-foreground">Industry recognized</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-muted/30">
        <div className="container px-4">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={containerVariants}
          >
            <motion.div variants={textVariants}>
              <Badge variant="secondary" className="w-fit mx-auto">
                Popular Courses
              </Badge>
            </motion.div>
            <motion.h2 variants={textVariants} className="text-3xl lg:text-5xl font-bold">
              Master In-Demand Skills
            </motion.h2>
            <motion.p variants={textVariants} className="text-xl text-muted-foreground max-w-[600px] mx-auto">
              Choose from our comprehensive library of courses designed by industry experts
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-3 left-3" variant="secondary">
                        {course.level}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{course.description}</CardDescription>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{course.students}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-primary">{course.price}</span>
                          <span className="text-sm text-muted-foreground line-through">{course.originalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button className="w-full">Enroll Now</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Courses
            </Button>
          </div>
        </div>
      </section>

      {/* Bootcamps Section */}
      <section id="bootcamps" className="py-20">
        <div className="container px-4">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={containerVariants}
          >
            <motion.div variants={textVariants}>
              <Badge variant="secondary" className="w-fit mx-auto">
                Intensive Training
              </Badge>
            </motion.div>
            <motion.h2 variants={textVariants} className="text-3xl lg:text-5xl font-bold">
              Career-Changing Bootcamps
            </motion.h2>
            <motion.p variants={textVariants} className="text-xl text-muted-foreground max-w-[600px] mx-auto">
              Accelerate your career with our intensive, job-focused bootcamp programs
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {bootcamps.map((bootcamp, index) => (
              <motion.div
                key={bootcamp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <Image
                        src={bootcamp.image || "/placeholder.svg"}
                        alt={bootcamp.title}
                        width={400}
                        height={250}
                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {bootcamp.placement}% Job Placement
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <CardTitle className="text-xl">{bootcamp.title}</CardTitle>
                      <CardDescription className="text-base">{bootcamp.description}</CardDescription>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{bootcamp.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{bootcamp.startDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>{bootcamp.format}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-primary">{bootcamp.price}</span>
                          <span className="text-sm text-muted-foreground line-through">{bootcamp.originalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 space-y-3">
                    <Button className="w-full" size="lg">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Learn More
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Banner */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="container px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center text-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={containerVariants}
          >
            <div className="space-y-6">
              <div className="space-y-4">
                <motion.div variants={textVariants}>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    📧 Stay Updated
                  </Badge>
                </motion.div>
                <motion.h2 variants={textVariants} className="text-3xl lg:text-5xl font-bold">
                  Never Miss a Learning Opportunity
                </motion.h2>
                <motion.p variants={textVariants} className="text-xl text-white/90 max-w-2xl mx-auto">
                  Subscribe to our newsletter and get the latest courses, bootcamp announcements, career tips, and
                  exclusive discounts delivered to your inbox.
                </motion.p>
              </div>

              <motion.div variants={textVariants} className="max-w-md mx-auto">
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className={`w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
                          submitStatus.type === "error"
                            ? "ring-2 ring-red-400 focus:ring-red-500"
                            : "focus:ring-white/50"
                        }`}
                        disabled={isSubmitting}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="bg-white text-primary hover:bg-white/90 font-semibold px-8 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                          <span>Subscribing...</span>
                        </div>
                      ) : (
                        "Subscribe"
                      )}
                    </Button>
                  </div>

                  {/* Status Messages */}
                  {submitStatus.type && (
                    <div
                      className={`p-3 rounded-lg text-sm font-medium transition-all ${
                        submitStatus.type === "success"
                          ? "bg-green-500/20 text-green-100 border border-green-400/30"
                          : "bg-red-500/20 text-red-100 border border-red-400/30"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {submitStatus.type === "success" ? (
                          <div className="w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-4 h-4 bg-red-400 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        )}
                        <span>{submitStatus.message}</span>
                      </div>
                    </div>
                  )}
                </form>

                {!submitStatus.type && (
                  <p className="text-sm text-white/70 mt-3">Join 25,000+ learners. Unsubscribe anytime.</p>
                )}
              </motion.div>

              <motion.div
                variants={textVariants}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/80"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Weekly course updates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Exclusive discounts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>Career insights</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t">
        <div className="container px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold">TechWorld with Ishrat</span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                Empowering learners worldwide with quality education and career-focused training programs.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm">
                  Twitter
                </Button>
                <Button variant="ghost" size="sm">
                  LinkedIn
                </Button>
                <Button variant="ghost" size="sm">
                  YouTube
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Courses</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">
                  Web Development
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Data Science
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Mobile Development
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  UI/UX Design
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Bootcamps</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">
                  Full-Stack Developer
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Data Science
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Cybersecurity
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  DevOps
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Support</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">
                  Help Center
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Contact Us
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="#" className="block hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} TechWorld with Ishrat. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <Badge variant="outline">🌟 Trusted by 50,000+ students</Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
