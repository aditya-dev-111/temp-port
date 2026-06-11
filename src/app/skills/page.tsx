"use client";

import { motion } from "framer-motion";
import contentData from "@/data/content.json";

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
        <h1 className="text-4xl font-bold mb-4">Technical Arsenal</h1>
        <p className="text-muted-foreground text-lg">Technologies and tools I use to build robust solutions.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {Object.entries(contentData.skills).map(([category, skills], i) => (
          <motion.div key={category} variants={container} initial="hidden" animate="show" className="space-y-4">
            <h2 className="text-xl font-semibold capitalize border-b border-white/10 pb-2">{category}</h2>
            <div className="flex flex-wrap gap-3">
              {(skills as string[]).map((skill, j) => (
                <motion.div
                  key={j}
                  variants={item}
                  className="px-4 py-2 bg-secondary/50 backdrop-blur-sm border border-white/10 rounded-lg text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}