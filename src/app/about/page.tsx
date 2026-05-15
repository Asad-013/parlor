"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { staff } from "@/lib/mock-data";
import { Star, Award, Heart, Users, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-light/20 to-gold-light/30" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">About Us</span>
              <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
                Your Beauty, Our <span className="gradient-text">Passion</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Luxe Beauty, we believe everyone deserves to feel beautiful. Founded with a vision to bring world-class beauty services to Dhaka, we combine expertise with luxury for an unforgettable salon experience.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, value: "10,000+", label: "Happy Clients", color: "text-blue-500" },
                { icon: Award, value: "15+", label: "Awards Won", color: "text-gold" },
                { icon: Heart, value: "50+", label: "Expert Staff", color: "text-rose" },
                { icon: Sparkles, value: "3", label: "Luxury Branches", color: "text-primary" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border/50 text-center hover:shadow-lg hover:shadow-gold/5 transition-all"
                >
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Team</span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold mt-3 mb-4">
                Meet Our <span className="gradient-text">Experts</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {staff.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl transition-all group"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/10 via-rose/5 to-gold/10 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-gold/30 flex items-center justify-center text-3xl font-bold text-primary">
                      {member.name[0]}
                    </div>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-sm text-gold font-medium">{member.role}</p>
                    <p className="text-xs text-muted-foreground mt-2">{member.bio}</p>
                    <div className="flex items-center justify-center gap-1 mt-3">
                      <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                      <span className="text-sm font-medium">{member.rating}</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-1 mt-3">
                      {member.expertise.map((exp) => (
                        <span key={exp} className="px-2 py-0.5 rounded-full bg-accent text-xs text-muted-foreground">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
