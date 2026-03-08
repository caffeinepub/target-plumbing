import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  Building2,
  ChevronRight,
  DollarSign,
  Droplets,
  Flame,
  Home,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  ThumbsUp,
  Users,
  Waves,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Flame,
    title: "Water Heater Replacement",
    description:
      "Fast, professional water heater installation and replacement for all makes and models.",
  },
  {
    icon: Waves,
    title: "Sewer Line Replacement",
    description:
      "Expert sewer line diagnosis, repair, and full replacement with minimal disruption.",
  },
  {
    icon: Droplets,
    title: "Drain Cleaning",
    description:
      "Powerful hydro-jetting and snaking to clear any clog quickly and effectively.",
  },
  {
    icon: Wrench,
    title: "Water Line Repair",
    description:
      "Comprehensive water line repair and replacement to restore your water supply.",
  },
  {
    icon: Home,
    title: "Residential Plumbing",
    description:
      "Complete home plumbing services from faucet repairs to full system installations.",
  },
  {
    icon: Building2,
    title: "Commercial Plumbing",
    description:
      "Dependable commercial plumbing solutions for businesses of all sizes in Houston.",
  },
];

const whyUs = [
  {
    icon: Zap,
    title: "Fast Response",
    description: "Same-day service for urgent plumbing needs.",
  },
  {
    icon: Users,
    title: "Expert Technicians",
    description: "Fully licensed and experienced plumbers.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "Upfront quotes with no hidden fees.",
  },
  {
    icon: ThumbsUp,
    title: "Highly Rated",
    description: "5.0 stars from our Houston customers.",
  },
];

const reviews = [
  {
    quote:
      "I would highly recommend this company for any of your plumbing needs.",
    name: "Sarah M.",
    location: "Houston",
  },
  {
    quote: "I am so pleased with the service I received from Target Plumbing.",
    name: "James R.",
    location: "Houston",
  },
  {
    quote: "Fixed our problem very quickly and efficiently.",
    name: "Maria L.",
    location: "Houston",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/hero-plumber.dim_1600x900.jpg"
            alt="Professional plumber at work"
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Layered overlays for dramatic depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy/80 to-navy/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-widest">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                5.0 Google Rating — Houston's Best
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight mb-6"
            >
              Trusted Plumbing
              <br />
              <span className="text-gradient-blue">Services in Houston</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              className="text-white/75 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
            >
              Fast, reliable, and professional plumbing for Houston homeowners
              and businesses. Available 24/7 for emergencies.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:+17132910495"
                data-ocid="hero.call_now.button"
                className="cta-pulse flex items-center justify-center gap-3 bg-white text-navy-deep px-7 py-4 rounded-xl font-black text-base shadow-navy hover:bg-blue-pale transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <span className="flex items-center justify-center w-8 h-8 bg-blue-gradient rounded-lg shadow-brand flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-navy opacity-60 leading-none mb-0.5 uppercase tracking-wide">
                    Call Us Now — Free Estimate
                  </span>
                  +1 713-291-0495
                </span>
              </a>
              <Link
                to="/contact"
                data-ocid="hero.request_service.button"
                className="flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/25 text-white px-7 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all duration-200"
              >
                Request Service Online
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg
            viewBox="0 0 1440 80"
            className="w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="bg-white border-b border-border/60 py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
            {/* Rating */}
            <div className="flex flex-col items-center sm:items-start gap-1 py-5 sm:px-8 first:pl-0 last:pr-0">
              <div className="flex gap-0.5 mb-1">
                {["t1", "t2", "t3", "t4", "t5"].map((k) => (
                  <Star
                    key={k}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="font-display font-black text-foreground text-base leading-none">
                5.0 Google Rating
              </p>
              <p className="text-muted-foreground text-xs">
                Rated by Houston homeowners
              </p>
            </div>
            {/* Shield */}
            <div className="flex flex-col items-center sm:items-start gap-1 py-5 sm:px-8">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-5 h-5 text-blue-brand" />
                <p className="font-display font-black text-foreground text-base leading-none">
                  Licensed & Insured
                </p>
              </div>
              <p className="text-muted-foreground text-xs">
                Texas state licensed plumbers
              </p>
            </div>
            {/* Location */}
            <div className="flex flex-col items-center sm:items-start gap-1 py-5 sm:px-8">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-5 h-5 text-blue-brand" />
                <p className="font-display font-black text-foreground text-base leading-none">
                  Houston & Surrounding
                </p>
              </div>
              <p className="text-muted-foreground text-xs">
                Fast response across the metro area
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight mb-4"
            >
              Comprehensive Plumbing Services
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              From emergency repairs to complete system installations — every
              plumbing need covered.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                data-ocid={`services.item.${i + 1}`}
              >
                <Link to="/services" className="block group h-full">
                  <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 overflow-hidden relative">
                    {/* Hover accent line */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="p-7">
                      <div className="flex items-start justify-between mb-5">
                        <div className="w-14 h-14 bg-blue-pale rounded-2xl flex items-center justify-center group-hover:bg-blue-gradient group-hover:shadow-brand transition-all duration-300">
                          <service.icon className="w-7 h-7 text-blue-brand group-hover:text-white transition-colors duration-300" />
                        </div>
                        <span className="service-num text-muted-foreground/40 group-hover:text-blue-brand/60 transition-colors duration-300">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-blue-brand text-sm font-semibold group-hover:gap-2.5 transition-all duration-200">
                        Learn More <ChevronRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 lg:py-28 bg-navy-gradient text-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 right-20 w-80 h-80 rounded-full bg-blue-brand blur-3xl" />
          <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-blue-light blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
            >
              Why Choose Target Plumbing?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/60 text-lg mt-4 max-w-xl mx-auto"
            >
              The reason Houstonians call us first — and come back every time.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyUs.map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 h-full border-l-2 border-blue-light/30 hover:border-blue-light/70 transition-colors duration-300">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-blue-light" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-1.5 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="py-20 lg:py-28 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-full mb-5"
            >
              {["h1", "h2", "h3", "h4", "h5"].map((k) => (
                <Star
                  key={k}
                  className="w-4 h-4 fill-yellow-400 text-yellow-400"
                />
              ))}
              <span className="font-bold text-yellow-900 text-sm">
                5.0 on Google
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight"
            >
              What Houston Says
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {reviews.map((review) => (
              <motion.div key={review.name} variants={fadeUp}>
                <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-all duration-300">
                  <CardContent className="p-7">
                    <Quote className="w-8 h-8 text-blue-brand/20 mb-4" />
                    <p className="text-foreground text-base leading-relaxed mb-6 italic">
                      "{review.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-pale rounded-full flex items-center justify-center font-bold text-blue-brand text-sm">
                        {review.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {review.name}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {review.location}
                        </p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {["r1", "r2", "r3", "r4", "r5"].map((k) => (
                          <Star
                            key={k}
                            className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-10"
          >
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-blue-brand font-semibold text-sm hover:underline underline-offset-4"
            >
              See all reviews <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICE AREA ===== */}
      <section className="py-16 lg:py-20 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MapPin className="w-10 h-10 text-blue-brand mx-auto mb-4" />
            <h2 className="font-display text-2xl sm:text-3xl font-black text-foreground mb-3">
              Proudly Serving Houston & Surrounding Areas
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              We serve Houston, Katy, Sugar Land, Cypress, Spring Branch,
              Memorial, and all nearby communities with fast, professional
              plumbing services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-16 lg:py-20 bg-blue-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4"
            >
              Need a Plumber Today?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 text-lg mb-10">
              Call Target Plumbing now for fast, reliable service in Houston.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="tel:+17132910495"
                className="flex items-center justify-center gap-2.5 bg-white text-navy-deep px-8 py-4 rounded-xl font-bold text-lg shadow-navy hover:bg-blue-pale transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                +1 713-291-0495
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-200"
              >
                Request Service Online
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
