import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, ChevronRight, Phone } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    id: 1,
    title: "Water Heater Replacement",
    image: "/assets/generated/service-water-heater.dim_800x600.jpg",
    description:
      "Is your water heater failing, leaking, or no longer heating efficiently? Target Plumbing specializes in fast water heater replacement for all types — traditional tank, tankless, and hybrid systems. We carry top-brand units and can complete most installations in just a few hours.",
    benefits: [
      "Same-day installation available for most systems",
      "We handle all permits and disposal of old units",
      "Energy-efficient tankless options to lower your bills",
      "10-year workmanship guarantee on all installations",
    ],
    whenToCall: [
      "Water temperature is inconsistent or lukewarm",
      "Visible rust or corrosion on the tank",
      "Water heater is 10+ years old",
      "You notice unusual noises or water pooling",
    ],
  },
  {
    id: 2,
    title: "Sewer Line Replacement",
    image: "/assets/generated/service-sewer-line.dim_800x600.jpg",
    description:
      "A damaged or collapsed sewer line is a serious issue that requires prompt, professional attention. Our team uses advanced camera inspection technology to pinpoint the exact location of the problem before recommending the most cost-effective solution — trenchless or traditional replacement.",
    benefits: [
      "Video camera inspection for precise diagnosis",
      "Trenchless pipe-bursting to minimize yard disruption",
      "CIPP (Cured-In-Place Pipe) lining for older pipes",
      "City permit management and final inspections handled",
    ],
    whenToCall: [
      "Persistent sewage odors in your home or yard",
      "Multiple drains backing up simultaneously",
      "Soggy patches or lush grass in your yard",
      "Foundation cracks or shifting",
    ],
  },
  {
    id: 3,
    title: "Drain Cleaning",
    image: "/assets/generated/service-drain-cleaning.dim_800x600.jpg",
    description:
      "Slow or clogged drains are among the most common plumbing problems in Houston homes and businesses. Target Plumbing uses hydro-jetting — the most effective method available — to blast away grease, hair, scale, and debris, restoring your drains to full capacity.",
    benefits: [
      "High-pressure hydro-jetting removes all blockages",
      "Safe for all pipe materials including older galvanized",
      "Prevents future clogs with thorough cleaning",
      "No harsh chemicals that can damage pipes",
    ],
    whenToCall: [
      "Water drains slowly in sinks, tubs, or showers",
      "Gurgling sounds from drains",
      "Recurring clogs in the same drain",
      "Foul odors coming from drains",
    ],
  },
  {
    id: 4,
    title: "Drain Repair & Replacement",
    image: "/assets/generated/service-drain-cleaning.dim_800x600.jpg",
    description:
      "When drain cleaning isn't enough, damaged or deteriorated drain pipes need to be repaired or replaced. Whether it's a cracked p-trap under the sink or a corroded drain line behind the walls, our plumbers locate and fix drain issues correctly the first time.",
    benefits: [
      "Comprehensive drain system inspection and assessment",
      "Repair or replace cracked, corroded, or collapsed pipes",
      "Update outdated clay or cast-iron drains to modern PVC",
      "Minimal drywall damage with precise locating tools",
    ],
    whenToCall: [
      "Water damage or staining under sinks or on ceilings",
      "Persistent leak from drain connections",
      "Drain pipes are visibly corroded or cracked",
      "Water backs up even after professional cleaning",
    ],
  },
  {
    id: 5,
    title: "Water Line Repair & Replacement",
    image: "/assets/generated/service-water-line.dim_800x600.jpg",
    description:
      "A failing water line can compromise your home's water pressure, water quality, and structural integrity. Target Plumbing provides full water line services from leak detection and repair to complete main line replacement using the most durable modern materials.",
    benefits: [
      "Non-invasive leak detection using electronic equipment",
      "Trenchless pipe relining minimizes landscaping damage",
      "Upgrade to CPVC or copper for long-term reliability",
      "Full pressure testing and water quality checks after work",
    ],
    whenToCall: [
      "Sudden drop in water pressure throughout the home",
      "Unexplained spike in your water bill",
      "Wet spots, pooling, or erosion in your yard",
      "Discolored or odd-tasting water",
    ],
  },
  {
    id: 6,
    title: "Residential Plumbing",
    image: "/assets/generated/service-residential.dim_800x600.jpg",
    description:
      "From routine maintenance to complex remodeling, Target Plumbing is Houston homeowners' go-to plumbing partner. We handle everything in your home — kitchens, bathrooms, laundry rooms, and outdoor plumbing — with the care and expertise your home deserves.",
    benefits: [
      "Faucet, fixture, and toilet repair and replacement",
      "Full kitchen and bathroom remodel plumbing",
      "Leak detection and repair throughout the home",
      "Annual plumbing inspections and maintenance plans",
    ],
    whenToCall: [
      "Running toilet or leaking faucets wasting water",
      "Planning a kitchen or bathroom remodel",
      "Low water pressure in specific fixtures",
      "Pipe burst or sudden major leak",
    ],
  },
  {
    id: 7,
    title: "Commercial Plumbing",
    image: "/assets/generated/service-commercial.dim_800x600.jpg",
    description:
      "Houston businesses trust Target Plumbing for fast, reliable commercial plumbing services. We understand that every hour of downtime costs money, which is why we prioritize rapid response and efficient solutions for restaurants, offices, retail spaces, and industrial facilities.",
    benefits: [
      "24/7 emergency service to minimize business disruption",
      "Grease trap installation, cleaning, and maintenance",
      "Backflow prevention testing and certification",
      "Full commercial build-out plumbing for new construction",
    ],
    whenToCall: [
      "Commercial kitchen drain or grease trap issues",
      "Multi-unit building plumbing failures",
      "Annual backflow testing is due",
      "Expanding or remodeling your business space",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-gradient pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-blue-light font-semibold text-sm uppercase tracking-widest mb-4">
              Our Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
              Professional Plumbing Solutions
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Comprehensive plumbing services for Houston homes and businesses.
              Every job done right, the first time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                data-ocid={`services.item.${service.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-navy aspect-[4/3]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/30 to-transparent" />
                    <div className="absolute top-4 left-4 bg-blue-gradient text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest">
                      Service {service.id} of 7
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}
                >
                  <h2 className="font-display text-3xl sm:text-4xl font-black text-foreground tracking-tight mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed mb-7">
                    {service.description}
                  </p>

                  {/* Benefits */}
                  <div className="mb-7">
                    <h3 className="font-display font-bold text-base text-foreground mb-3 uppercase tracking-wide text-xs text-muted-foreground">
                      Benefits
                    </h3>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4.5 h-4.5 text-blue-brand flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* When to call */}
                  <Card className="border-amber-200 bg-amber-50/60">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        <h4 className="font-display font-bold text-sm text-amber-900 uppercase tracking-wide">
                          When to Call Us
                        </h4>
                      </div>
                      <ul className="space-y-1.5">
                        {service.whenToCall.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-amber-900/80"
                          >
                            <span className="text-amber-600 font-bold mt-0.5">
                              →
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-blue-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Contact us today for a free estimate on any plumbing service.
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
              Request Service Online <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
