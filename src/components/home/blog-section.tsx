"use client";

import { motion } from "framer-motion";
import { blogPosts } from "@/lib/mock-data";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function BlogSection() {
  return (
    <section className="py-24 bg-cream" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beauty Tips
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Beauty <span className="gradient-text">Journal</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Expert beauty tips, trends, and tutorials to keep you looking your best.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-primary/10 via-rose/5 to-gold/10 relative flex items-center justify-center">
                <span className="text-4xl opacity-30">📖</span>
                <Badge className="absolute top-3 left-3 bg-white/90 text-foreground hover:bg-white border-0 shadow-sm">
                  {post.category}
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-primary group-hover:gap-2 gap-1 transition-all">
                  Read More <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
