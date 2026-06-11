"use client";

import { motion } from "framer-motion";
import contentData from "@/data/content.json";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
        <h1 className="text-4xl font-bold mb-6">About Me</h1>
        <div className="prose prose-invert max-w-none text-muted-foreground text-lg leading-relaxed space-y-6">
          <p>
            I am a passionate software engineer with a focus on creating beautiful, high-performance web applications and AI-driven solutions. My journey started over 5 years ago when I built my first script, and since then, I've been obsessed with the intersection of design and technology.
          </p>
          <p>
            I believe that great software is built with empathy for the user. Performance, accessibility, and clean design are not afterthoughts—they are the core of the product.
          </p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="text-2xl font-bold mb-8">Experience</h2>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {contentData.experience.map((exp, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-primary z-10">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-secondary/30 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <span className="text-xs text-primary font-medium px-2 py-1 bg-primary/10 rounded-full">{exp.period}</span>
                </div>
                <div className="text-sm font-medium text-foreground/80 mb-4">{exp.company}</div>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}