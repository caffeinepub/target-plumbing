import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Phone, Quote, Star } from "lucide-react";
import { motion } from "motion/react";

const reviews = [
  {
    quote:
      "I would highly recommend this company for any of your plumbing needs. They were professional, on time, and did an excellent job.",
    name: "Sarah M.",
    neighborhood: "Houston Heights",
    service: "Water Heater Replacement",
    rating: 5,
  },
  {
    quote:
      "I am so pleased with the service I received from Target Plumbing. They explained everything clearly and the price was very fair.",
    name: "James R.",
    neighborhood: "Katy",
    service: "Sewer Line Repair",
    rating: 5,
  },
  {
    quote:
      "Fixed our problem very quickly and efficiently. The technician was knowledgeable and respectful of our home. Great company!",
    name: "Maria L.",
    neighborhood: "Sugar Land",
    service: "Drain Cleaning",
    rating: 5,
  },
  {
    quote:
      "Excellent service! They arrived on time and completed the job professionally. I have already recommended them to my neighbors.",
    name: "David K.",
    neighborhood: "Cypress",
    service: "Water Line Repair",
    rating: 5,
  },
  {
    quote:
      "Very professional and knowledgeable. Will definitely use again for any future plumbing needs. Best plumber in Houston!",
    name: "Linda T.",
    neighborhood: "Spring Branch",
    service: "Residential Plumbing",
    rating: 5,
  },
  {
    quote:
      "Target Plumbing went above and beyond to make sure the job was done right. Highly recommend to anyone in the Houston area.",
    name: "Robert S.",
    neighborhood: "Memorial",
    service: "Commercial Plumbing",
    rating: 5,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.slice(0, count).map((k) => (
        <Star key={k} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-gradient pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-blue-brand blur-3xl" />
          <div className="absolute bottom-0 left-20 w-60 h-60 rounded-full bg-blue-light blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {STAR_KEYS.map((k) => (
                <Star
                  key={k}
                  className="w-8 h-8 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
              5.0 Stars
            </h1>
            <p className="text-white/70 text-xl mb-2">
              Houston's Most Trusted Plumber
            </p>
            <p className="text-white/50 text-sm">Based on Google Reviews</p>
          </motion.div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-border shadow-card">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center gap-6">
                  <div>
                    <p className="font-display text-7xl font-black text-foreground leading-none mb-2">
                      5.0
                    </p>
                    <StarRating count={5} />
                    <p className="text-muted-foreground text-sm mt-2">
                      Based on Google Reviews
                    </p>
                  </div>
                  <div className="w-px h-24 bg-border" />
                  <div className="text-left space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground w-3">
                          {stars}
                        </span>
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <div className="w-28 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400 rounded-full"
                            style={{ width: stars === 5 ? "100%" : "0%" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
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
              Customer Testimonials
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight"
            >
              What Houston Is Saying
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {reviews.map((review) => (
              <motion.div key={review.name} variants={fadeUp}>
                <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-7 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <Quote className="w-8 h-8 text-blue-brand/20" />
                      <StarRating count={review.rating} />
                    </div>
                    <p className="text-foreground text-base leading-relaxed mb-6 flex-1 italic">
                      "{review.quote}"
                    </p>
                    <div className="border-t border-border pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-gradient rounded-full flex items-center justify-center font-bold text-white text-sm shadow-brand">
                          {review.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-foreground">
                            {review.name}
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {review.neighborhood}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-blue-brand bg-blue-pale px-2.5 py-1 rounded-full font-medium">
                        {review.service}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mb-4">
            Experience the Difference
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join hundreds of satisfied Houston customers. Call us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+17132910495"
              className="flex items-center justify-center gap-2.5 bg-white text-navy-deep px-8 py-4 rounded-xl font-bold text-base shadow-navy hover:bg-blue-pale transition-all duration-200"
            >
              <Phone className="w-5 h-5" />
              +1 713-291-0495
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all duration-200"
            >
              Book a Service <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
