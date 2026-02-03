"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ARTICLES = [
  {
    title: "How DionGroups Scales D2C Brands Profitably",
    excerpt:
      "An inside look at our performance-driven frameworks for scaling D2C brands—covering acquisition, retention, funnel optimization, and sustainable ROAS growth.",
    category: "Case Study",
    readTime: "6 min read",
    color: "from-blue-600 to-cyan-500",
    link: "#",
  },
  {
    title: "Performance Marketing That Delivers Measurable ROI",
    excerpt:
      "Why vanity metrics fail and how DionGroups engineers revenue-focused ad systems using Meta Ads, Google Ads, and data-backed optimization strategies.",
    category: "Performance",
    readTime: "7 min read",
    color: "from-purple-600 to-pink-500",
    link: "#",
  },
  {
    title: "Building Scalable Marketing Infrastructure for Growth",
    excerpt:
      "From lead-generation systems to conversion-focused funnels, discover how we design future-proof marketing infrastructure that scales without breaking.",
    category: "Strategy",
    readTime: "5 min read",
    color: "from-orange-500 to-red-500",
    link: "#",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
      className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 overflow-hidden"
    >
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-[20%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 right-[10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold text-white mb-16 text-center tracking-tight"
        >
          Insights
        </motion.h2>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article, index) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Link href={article.link} className="group block h-full">
                <div className="h-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm transition-colors hover:bg-white/10 flex flex-col">
                  
                  {/* Top Gradient Bar */}
                  <div className={`h-2 bg-gradient-to-r ${article.color}`} />

                  <div className="p-8 flex flex-col flex-1">
                    {/* Meta */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-white">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">
                        {article.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 leading-relaxed flex-1 mb-6">
                      {article.excerpt}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center text-blue-400 font-bold text-sm group-hover:translate-x-2 transition-transform">
                      Read Article <span className="ml-2">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
