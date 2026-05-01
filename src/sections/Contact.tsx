'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';

const contactDetails = [
  { Icon: MapPin, label: 'Location', value: 'Lahore, Pakistan' },
  { Icon: Phone, label: 'Phone', value: '+92 309 1888687', href: 'tel:+923091888687' },
  { Icon: Mail, label: 'Email', value: 'abdullah2k.dev@gmail.com', href: 'mailto:abdullah2k.dev@gmail.com' },
];

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Get In Touch" subtitle="Let's work together" />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-10"
          >
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Contact Info</h3>
              <p className="text-foreground/70 leading-relaxed text-lg">
                Have a project in mind or want to collaborate? Drop me a message and
                I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-8">
              {contactDetails.map(({ Icon, label, value, href }) => {
                const inner = (
                  <>
                    <div className="p-4 bg-primary/10 text-primary rounded-2xl">
                      <Icon size={26} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-xl mb-1">{label}</h4>
                      <p className="text-foreground/70 text-lg">{value}</p>
                    </div>
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-5 group"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="flex items-start gap-5">
                    {inner}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 bg-surface p-8 md:p-10 rounded-[2rem] border border-border shadow-lg"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold tracking-wide uppercase text-foreground/80">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-background border border-border rounded-xl px-4 py-4 text-foreground focus:outline-none focus:border-primary transition-colors text-lg"
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold tracking-wide uppercase text-foreground/80">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-background border border-border rounded-xl px-4 py-4 text-foreground focus:outline-none focus:border-primary transition-colors text-lg"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold tracking-wide uppercase text-foreground/80">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full bg-background border border-border rounded-xl px-4 py-4 text-foreground focus:outline-none focus:border-primary transition-colors text-lg"
                  placeholder="Project Inquiry"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold tracking-wide uppercase text-foreground/80">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-background border border-border rounded-xl px-4 py-4 text-foreground focus:outline-none focus:border-primary transition-colors resize-none text-lg"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto h-14 mt-4 text-lg">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
