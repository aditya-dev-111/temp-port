"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import contentData from "@/data/content.json";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col justify-center min-h-[90vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold tracking-wide backdrop-blur-md">
          Available for new opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/80 to-primary">
          Hi, I&apos;m {contentData.profile.name}.<br />
          I build the future.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
          {contentData.profile.headline}
        </p>

        <div className="flex flex-wrap gap-4 mb-16">
          <Link
            href="/projects"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            View Projects <ArrowRight size={18} />
          </Link>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 bg-secondary text-secondary-foreground border border-white/10 px-6 py-3 rounded-xl font-medium hover:bg-secondary/80 transition-all hover:scale-105 active:scale-95"
          >
            Download CV <Download size={18} />
          </a>
        </div>

        <div className="flex items-center gap-6 text-muted-foreground">
          <a href={contentData.profile.social.github} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors p-2 hover:bg-white/5 rounded-full">
            <Github size={24} />
          </a>
          <a href={contentData.profile.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors p-2 hover:bg-white/5 rounded-full">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${contentData.profile.email}`} className="hover:text-foreground transition-colors p-2 hover:bg-white/5 rounded-full">
            <Mail size={24} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
      >
        {[
          { label: "Years Experience", value: "5+" },
          { label: "Projects Completed", value: "40+" },
          { label: "Open Source Commits", value: "1.2k" },
          { label: "Happy Clients", value: "25+" },
        ].map((stat, i) => (
          <div key={i} className="text-center md:text-left">
            <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}