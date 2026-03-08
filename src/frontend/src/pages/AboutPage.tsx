import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Clock,
  DollarSign,
  Heart,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Award,
    title: "Quality Workmanship",
    description:
      "We don't cut corners. Every job is completed to the highest standards using premium materials and proven techniques that stand the test of time.",
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description:
      "When you call Target Plumbing, we show up on time, communicate clearly, and get the job done right — every single time.",
  },
  {
    icon: DollarSign,
    title: "Honest Pricing",
    description:
      "No surprise charges. We provide upfront, detailed quotes before work begins so you know exactly what to expect.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "Our 5.0-star rating isn't just a number — it reflects our commitment to treating every customer like a valued neighbor.",
  },
];

const credentials = [
  { icon: ShieldCheck, label: "Licensed & Insured in Texas" },
  { icon: Award, label: "5.0 Google Star Rating" },
  { icon: Users, label: "Hundreds of Houston Families Served" },
  { icon: Clock, label: "24/7 Emergency Service Available" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-gradient pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-brand blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-blue-light font-semibold text-sm uppercase tracking-widest mb-4">
              Our Story
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
              About Target Plumbing
            </h1>
            <p className="text-white/70 text-lg sm:text-xl leading-relaxed">
              Houston's most trusted residential and commercial plumbing
              company, dedicated to delivering excellence on every job.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              <motion.p
                variants={fadeUp}
                className="text-blue-brand font-semibold text-sm uppercase tracking-widest mb-4"
              >
                Who We Are
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl sm:text-4xl font-black text-foreground tracking-tight mb-6"
              >
                Serving Houston with Pride
              </motion.h2>
              <motion.div
                variants={fadeUp}
                className="space-y-5 text-muted-foreground text-base leading-relaxed"
              >
                <p>
                  Target Plumbing was founded with one goal in mind: to bring
                  honest, high-quality plumbing services to the Houston
                  community. We believe every homeowner and business owner
                  deserves a plumber they can trust — someone who shows up, does
                  the job right, and charges a fair price.
                </p>
                <p>
                  Based in Houston, Texas, we serve residential and commercial
                  customers across the greater Houston area, including Katy,
                  Sugar Land, Cypress, Spring Branch, Memorial, and beyond. Our
                  team of licensed, experienced plumbers handles everything from
                  simple repairs to complete system overhauls.
                </p>
                <p>
                  We've built our reputation one satisfied customer at a time.
                  Our 5.0 Google rating reflects the trust Houstonians have
                  placed in us, and we take that responsibility seriously every
                  day we go to work.
                </p>
              </motion.div>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="space-y-4"
            >
              {credentials.map((cred) => (
                <motion.div key={cred.label} variants={fadeUp}>
                  <div className="flex items-center gap-4 p-5 bg-blue-pale rounded-2xl">
                    <div className="w-12 h-12 bg-blue-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-brand">
                      <cred.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-display font-bold text-foreground text-base">
                      {cred.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeUp}
              className="text-blue-brand font-semibold text-sm uppercase tracking-widest mb-3"
            >
              Our Values
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight"
            >
              What Drives Everything We Do
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value) => (
              <motion.div key={value.title} variants={fadeUp}>
                <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-blue-pale rounded-xl flex items-center justify-center mb-5">
                      <value.icon className="w-6 h-6 text-blue-brand" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team / License section */}
      <section className="py-20 lg:py-28 bg-navy-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div
                variants={fadeUp}
                className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
              >
                <ShieldCheck className="w-8 h-8 text-blue-light" />
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight mb-6"
              >
                Licensed, Insured & Ready to Help
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-white/70 text-lg leading-relaxed mb-4"
              >
                Every member of our team is a licensed plumbing professional
                with years of hands-on experience in Houston's residential and
                commercial markets. We carry full liability insurance and adhere
                to all Texas state plumbing codes and regulations.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-white/70 text-lg leading-relaxed mb-10"
              >
                Whether you're dealing with a minor leak or a major system
                failure, you can count on Target Plumbing to dispatch a
                qualified professional who will handle your situation with
                expertise and care.
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <a
                  href="tel:+17132910495"
                  className="flex items-center justify-center gap-2.5 bg-white text-navy-deep px-8 py-4 rounded-xl font-bold text-base hover:bg-blue-pale transition-all duration-200"
                >
                  <Phone className="w-5 h-5" />
                  +1 713-291-0495
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all duration-200"
                >
                  Get a Free Quote <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
