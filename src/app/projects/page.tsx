"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import contentData from "@/data/content.json";
import { useState } from "react";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "AI", "Web3", "SaaS"];

  const filteredProjects = filter === "All" 
    ? contentData.projects 
    : contentData.projects.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">Featured Projects</h1>
        <p className="text-muted-foreground text-lg">A selection of my best work in AI, Web3, and SaaS.</p>
        
        <div className="flex gap-4 mt-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative bg-secondary/30 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-br from-primary/20 to-purple-500/20 w-full object-cover">
              {/* Image placeholder - normally use next/image here */}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <div className="flex gap-2">
                  <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
                  <a href={project.demo} className="text-muted-foreground hover:text-primary transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, j) => (
                  <span key={j} className="text-xs px-2 py-1 bg-white/5 rounded-md border border-white/10 text-foreground/80">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}