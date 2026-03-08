import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const services = [
  { value: "water-heater", label: "Water Heater Replacement" },
  { value: "sewer-line", label: "Sewer Line Replacement" },
  { value: "drain-cleaning", label: "Drain Cleaning" },
  { value: "drain-repair", label: "Drain Repair & Replacement" },
  { value: "water-line", label: "Water Line Repair & Replacement" },
  { value: "residential", label: "Residential Plumbing" },
  { value: "commercial", label: "Commercial Plumbing" },
  { value: "general", label: "General / Other" },
];

const businessHours = [
  { day: "Monday – Friday", hours: "7:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 5:00 PM" },
  { day: "Sunday", hours: "Emergency Only" },
  { day: "Emergency Service", hours: "24/7" },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ContactPage() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await actor.submitForm(
        form.name,
        form.email,
        form.phone,
        form.service || "General",
        form.message,
      );
      setSubmitStatus("success");
      setForm(initialForm);
    } catch (err) {
      console.error("Form submission error:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-gradient pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-blue-brand blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-blue-light font-semibold text-sm uppercase tracking-widest mb-4">
              Get In Touch
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
              Contact Us
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Ready to get started? Call us now or fill out the form below and
              we'll be in touch shortly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info — left */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Phone */}
              <motion.div variants={fadeUp}>
                <Card className="border-border shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-blue-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-brand">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-foreground mb-1">
                          Call Us
                        </h3>
                        <a
                          href="tel:+17132910495"
                          className="text-blue-brand font-semibold text-lg hover:underline underline-offset-2"
                        >
                          +1 713-291-0495
                        </a>
                        <p className="text-muted-foreground text-sm mt-1">
                          Available for emergencies 24/7
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Address */}
              <motion.div variants={fadeUp}>
                <Card className="border-border shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-blue-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-brand">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-foreground mb-1">
                          Our Address
                        </h3>
                        <p className="text-foreground text-sm leading-relaxed">
                          2870 Gessner Rd Unit C013
                          <br />
                          Houston, TX 77080
                        </p>
                        <p className="text-muted-foreground text-xs mt-1">
                          Serving Houston & surrounding areas
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Hours */}
              <motion.div variants={fadeUp}>
                <Card className="border-border shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-blue-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-brand">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-base text-foreground mb-3">
                          Business Hours
                        </h3>
                        <div className="space-y-2">
                          {businessHours.map((item) => (
                            <div
                              key={item.day}
                              className="flex items-center justify-between text-sm"
                            >
                              <span className="text-muted-foreground">
                                {item.day}
                              </span>
                              <span
                                className={`font-medium ${
                                  item.day === "Emergency Service"
                                    ? "text-blue-brand"
                                    : "text-foreground"
                                }`}
                              >
                                {item.hours}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Form — right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <Card className="border-border shadow-card">
                <CardContent className="p-8">
                  <h2 className="font-display text-2xl font-black text-foreground mb-2">
                    Request a Service
                  </h2>
                  <p className="text-muted-foreground text-sm mb-8">
                    Fill out the form and we'll get back to you within 1
                    business hour.
                  </p>

                  {/* Success State */}
                  {submitStatus === "success" && (
                    <div
                      data-ocid="contact.success_state"
                      className="flex items-start gap-4 p-5 bg-green-50 border border-green-200 rounded-xl mb-6"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-900 text-sm">
                          Request Submitted!
                        </p>
                        <p className="text-green-800 text-sm mt-0.5">
                          Thank you! We've received your request and will
                          contact you within 1 business hour. For urgent needs,
                          call +1 713-291-0495.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error State */}
                  {submitStatus === "error" && (
                    <div
                      data-ocid="contact.error_state"
                      className="flex items-start gap-4 p-5 bg-red-50 border border-red-200 rounded-xl mb-6"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-red-900 text-sm">
                          Something went wrong
                        </p>
                        <p className="text-red-800 text-sm mt-0.5">
                          Please try again or call us directly at +1
                          713-291-0495.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <Label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          data-ocid="contact.name.input"
                          type="text"
                          placeholder="John Smith"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          required
                          autoComplete="name"
                          className="h-11"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <Label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          data-ocid="contact.email.input"
                          type="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          required
                          autoComplete="email"
                          className="h-11"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div>
                        <Label
                          htmlFor="phone"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="contact.phone.input"
                          type="tel"
                          placeholder="+1 (713) 000-0000"
                          value={form.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          autoComplete="tel"
                          className="h-11"
                        />
                      </div>

                      {/* Service */}
                      <div>
                        <Label
                          htmlFor="service"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Service Needed
                        </Label>
                        <Select
                          value={form.service}
                          onValueChange={(val) => handleChange("service", val)}
                        >
                          <SelectTrigger
                            id="service"
                            data-ocid="contact.service.select"
                            className="h-11"
                          >
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <Label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground mb-1.5 block"
                      >
                        Describe Your Issue{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="contact.message.textarea"
                        placeholder="Please describe the plumbing issue you're experiencing..."
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        required
                        rows={5}
                        className="resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={isSubmitting || !actor}
                      className="w-full h-12 bg-blue-gradient text-white font-bold text-base shadow-brand hover:opacity-90 transition-opacity rounded-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Service Request"
                      )}
                    </Button>

                    <p className="text-center text-muted-foreground text-xs">
                      Or call us directly:{" "}
                      <a
                        href="tel:+17132910495"
                        className="text-blue-brand font-medium hover:underline"
                      >
                        +1 713-291-0495
                      </a>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-navy border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.1729767956743!2d-95.5370!3d29.8200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s2870+Gessner+Rd+Unit+C013%2C+Houston%2C+TX+77080!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Target Plumbing Location"
              data-ocid="contact.map_marker"
            />
          </div>
        </div>
      </section>
    </>
  );
}
