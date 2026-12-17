import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  MapPin,
  Sparkles,
  ShieldCheck,
  Car,
  Truck,
  Bike,
  Droplets,
  Gauge,
  Sun,
  Disc,
  Wrench,
  Layers,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  CreditCard,
  Award,
  ZoomIn,
} from "lucide-react";

// --- Custom SVG Brand Icon ---
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4.37 0 1 1 12.63 8 4 4.37 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
  note?: string;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// --- Data ---
const SERVICES: Service[] = [
  {
    id: "interior",
    title: "Interior Detailing",
    description:
      "Deep interior cleaning, vacuuming, surface treatment, and refreshing your vehicle's cabin.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    icon: Sparkles,
  },
  {
    id: "exterior",
    title: "Exterior Detailing",
    description:
      "Professional exterior cleaning to restore a clean, polished appearance.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    icon: Car,
  },
  {
    id: "paint-correction",
    title: "Paint Correction & Polishing",
    description:
      "Professional paint refinement to improve gloss and address visible paint imperfections.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    icon: Layers,
  },
  {
    id: "ceramic-coating",
    title: "Ceramic Coating",
    description:
      "Long-lasting paint protection with available 5-year and 7-year coating options.",
    note: "Confirm exact product specifications and warranty conditions with the team.",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
    icon: ShieldCheck,
  },
  {
    id: "engine-bay",
    title: "Engine Bay Detailing",
    description:
      "Careful cleaning and detailing of your vehicle's engine compartment.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    icon: Gauge,
  },
  {
    id: "undercarriage",
    title: "Undercarriage Cleaning",
    description: "Professional cleaning of accessible undercarriage areas.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
    icon: Wrench,
  },
  {
    id: "headlight",
    title: "Headlight Restoration",
    description:
      "Restore clarity and improve the appearance of cloudy headlights.",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
    icon: Sun,
  },
  {
    id: "wheels",
    title: "Rim & Wheel Detailing",
    description: "Detailed wheel cleaning for a refreshed, premium finish.",
    image:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=900&q=80",
    icon: Disc,
  },
  {
    id: "motorcycle",
    title: "Motorcycle & Slingshot Detailing",
    description:
      "Specialized detailing services for motorcycles and Slingshot vehicles.",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    icon: Bike,
  },
  {
    id: "fleet",
    title: "Fleet Washing & Maintenance",
    description:
      "Mobile cleaning and maintenance solutions for business fleets and dealership partners.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    icon: Truck,
  },
];

const GALLERY_CATEGORIES = [
  "All",
  "Exterior Detailing",
  "Interior Detailing",
  "Paint Correction",
  "Ceramic Coating",
  "Wheel Detailing",
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Gloss Black Exterior Finish (Stock Showcase)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Luxury Cabin Refresh (Stock Showcase)",
    category: "Interior Detailing",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Deep Mirror Paint Refinement (Stock Showcase)",
    category: "Paint Correction",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Hydrophobic Water Beading (Stock Showcase)",
    category: "Ceramic Coating",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Precision Wheel & Caliper Care (Stock Showcase)",
    category: "Wheel Detailing",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Showroom Reflection Finish (Stock Showcase)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
  },
];

const VEHICLE_TYPES = [
  {
    name: "Sedans",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "SUVs",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Trucks",
    image:
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Luxury Cars",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Motorcycles",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Slingshots",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Commercial Fleets",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "What areas do you service?",
    answer:
      "We proudly provide mobile detailing throughout Raleigh, Cary, and surrounding North Carolina communities. Contact us directly to confirm availability for your specific location.",
  },
  {
    question: "Are you a mobile detailing business?",
    answer:
      "Yes! Finally Car Detailing is a 100% mobile automotive detailing service. We do not have a public storefront—we bring professional detailing directly to your driveway or preferred location.",
  },
  {
    question: "What detailing services do you offer?",
    answer:
      "We offer Interior Detailing, Exterior Detailing, Paint Correction & Polishing, Ceramic Coating, Engine Bay Detailing, Undercarriage Cleaning, Headlight Restoration, Rim & Wheel Detailing, Motorcycle & Slingshot Detailing, and Fleet Washing & Maintenance.",
  },
  {
    question: "Do you offer ceramic coating?",
    answer:
      "Yes, we offer professional ceramic coating services designed to enhance paint gloss, provide hydrophobic protection, and make maintenance easier.",
  },
  {
    question:
      "What is the difference between 5-year and 7-year ceramic coating?",
    answer:
      "We offer both 5-year and 7-year ceramic coating options depending on your desired level of long-term paint protection. Please contact our team directly to confirm exact product specifications, prep requirements, and warranty conditions.",
  },
  {
    question: "Do you detail SUVs and trucks?",
    answer:
      "Absolutely. We service sedans, SUVs, trucks, luxury vehicles, motorcycles, Slingshots, and commercial fleets.",
  },
  {
    question: "Do you detail motorcycles?",
    answer:
      "Yes, we provide specialized detailing services for both motorcycles and Slingshot vehicles.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can reach out directly via Instagram DM (@finallycardetailing) or call/text us at 1 (786) 518-8765 or 1 (984) 381-0339. Let us know your vehicle type and desired service to arrange your appointment.",
  },
  {
    question: "Do you accept online payments?",
    answer:
      "Yes, convenient online payment options are available. Ask our team when confirming your booking for accepted payment methods.",
  },
  {
    question: "Do I need to provide water or electricity?",
    answer:
      "Equipment and hookup needs can vary depending on the service and location. Please contact our team directly before your appointment to confirm whether water or power access is needed.",
  },
];

// --- Main Component ---
export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryCategory, setActiveGalleryCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedService, setSelectedService] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    vehicleType: "Sedan",
    makeModel: "",
    service: "Interior Detailing",
    date: "",
    location: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookServiceClick = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setFormData((prev) => ({ ...prev, service: serviceTitle }));
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const filteredGallery =
    activeGalleryCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeGalleryCategory);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Ceramic Coating", href: "#ceramic" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#08090B] text-white selection:bg-[#1677FF] selection:text-white overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#08090B]/90 backdrop-blur-md border-[#252A32] py-3.5 shadow-xl shadow-black/40"
            : "bg-gradient-to-b from-[#08090B]/85 to-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1677FF] to-[#0A46A8] flex items-center justify-center shadow-lg shadow-[#1677FF]/30 group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-bold tracking-[0.16em] text-sm md:text-base uppercase text-white">
                FINALLY
              </span>
              <span className="text-[10px] tracking-[0.22em] text-[#A1A8B3] uppercase mt-0.5">
                Car Detailing
              </span>
            </div>
          </a>

          {/* Desktop Center Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.14em] text-[#A1A8B3] hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#1677FF] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-md transition-all shadow-lg shadow-[#1677FF]/25 hover:shadow-[#1677FF]/40"
            >
              Book Your Detail
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href="#contact"
              className="bg-[#1677FF] text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-md"
            >
              Book
            </a>
            <button
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#1677FF] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#12151A] border-b border-[#252A32] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.14em] text-[#A1A8B3] hover:text-white py-2 border-b border-[#252A32]/60"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 bg-[#1677FF] text-center text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 rounded-md"
                >
                  Book Your Detail
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/95 via-[#08090B]/75 to-[#08090B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-[#08090B]/40" />
        <div className="absolute -left-32 top-1/3 w-96 h-96 bg-[#1677FF]/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12151A]/85 border border-[#252A32] backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#1677FF] animate-pulse" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A8B3]">
                Raleigh • Cary • North Carolina
              </span>
            </div>

            <h1 className="font-heading font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-white mb-6">
              Your Car.
              <br />
              Our Passion.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1677FF] to-[#63A4FF]">
                Perfection.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#A1A8B3] max-w-xl leading-relaxed mb-9">
              Premium mobile car detailing that brings showroom-quality results
              directly to your driveway.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#1677FF]/30 hover:shadow-[#1677FF]/50"
              >
                Book Your Detail
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-[#12151A]/80 hover:bg-[#1B2028] border border-[#252A32] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md backdrop-blur-sm transition-all"
              >
                Explore Our Services
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#A1A8B3] tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#1677FF] shrink-0" />
              <span>Professional Mobile Detailing | Serving Raleigh &amp; Cary</span>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#trust"
          aria-label="Scroll down"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#A1A8B3] hover:text-white transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#1677FF]" />
        </motion.a>
      </section>

      {/* 3. Trust & Statistics Strip */}
      <section
        id="trust"
        className="border-y border-[#252A32] bg-[#12151A]/75 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#252A32]">
            {[
              {
                icon: Car,
                title: "Mobile Convenience",
                subtitle: "We come directly to your location",
              },
              {
                icon: Sparkles,
                title: "Premium Detailing",
                subtitle: "Interior, exterior & protection care",
              },
              {
                icon: Award,
                title: "Professional Care",
                subtitle: "Focused on every surface & detail",
              },
              {
                icon: MapPin,
                title: "Raleigh & Cary Coverage",
                subtitle: "Serving surrounding NC communities",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-4 pt-6 sm:pt-0 lg:px-6 first:pt-0 first:lg:pl-0"
              >
                <div className="w-12 h-12 rounded-lg bg-[#1677FF]/10 border border-[#1677FF]/25 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white text-sm md:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A1A8B3] mt-0.5">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 bg-[#08090B]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Our Services
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl md:text-5xl text-white mt-3 leading-tight">
              Detailing That Goes Beyond The Surface.
            </h2>
            <p className="text-[#A1A8B3] mt-4 text-sm sm:text-base leading-relaxed">
              From a spotless interior to a flawless exterior finish, we deliver
              professional detailing solutions tailored to your vehicle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.08 }}
                className="group bg-[#12151A] border border-[#252A32] rounded-xl overflow-hidden flex flex-col hover:border-[#1677FF]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/20"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-[#12151A]/20 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-[#08090B]/80 backdrop-blur-sm border border-[#252A32] flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-[#1677FF]" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-[#1677FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#A1A8B3] mt-2.5 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  {service.note && (
                    <p className="text-[11px] text-[#63A4FF] mt-2 italic">
                      {service.note}
                    </p>
                  )}

                  <div className="mt-6 pt-4 border-t border-[#252A32] flex items-center justify-between gap-3">
                    <a
                      href="#contact"
                      onClick={() => handleBookServiceClick(service.title)}
                      className="text-xs font-medium uppercase tracking-wider text-[#A1A8B3] hover:text-white transition-colors"
                    >
                      Learn More
                    </a>
                    <button
                      onClick={() => handleBookServiceClick(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-[#1677FF]/10 hover:bg-[#1677FF] text-[#63A4FF] hover:text-white border border-[#1677FF]/30 px-4 py-2 rounded-md transition-all"
                    >
                      Book This Service
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ceramic Coating Showcase */}
      <section
        id="ceramic"
        className="py-24 bg-[#12151A] border-y border-[#252A32] relative overflow-hidden"
      >
        <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1677FF]/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden border border-[#252A32] shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=80"
              alt="Hydrophobic water beading on glossy luxury vehicle"
              loading="lazy"
              className="w-full h-[420px] sm:h-[480px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 bg-[#08090B]/80 backdrop-blur-md border border-[#252A32] p-4 rounded-xl">
              <Droplets className="w-6 h-6 text-[#1677FF] shrink-0" />
              <p className="text-xs sm:text-sm text-[#A1A8B3]">
                Advanced hydrophobic surface protection engineered for lasting
                depth and easier maintenance.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Ceramic Protection
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl md:text-5xl text-white mt-3 leading-tight">
              Protection That Shines.
            </h2>
            <p className="text-[#A1A8B3] mt-4 text-sm sm:text-base leading-relaxed">
              Give your vehicle a premium finish with professional ceramic
              coating services. Contact us directly to confirm exact product
              specifications and warranty terms for your vehicle.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="p-5 rounded-xl bg-[#08090B] border border-[#252A32] hover:border-[#1677FF]/60 transition-colors">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#1677FF]">
                  Option 01
                </span>
                <h3 className="font-heading font-bold text-xl text-white mt-1">
                  5-Year Ceramic Coating
                </h3>
                <p className="text-xs text-[#A1A8B3] mt-2">
                  Long-term gloss enhancement and hydrophobic protection.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#08090B] border border-[#1677FF]/40 shadow-lg shadow-[#1677FF]/10">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#63A4FF]">
                  Option 02
                </span>
                <h3 className="font-heading font-bold text-xl text-white mt-1">
                  7-Year Ceramic Coating
                </h3>
                <p className="text-xs text-[#A1A8B3] mt-2">
                  Our highest tier of extended paint protection and shine.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {[
                "Enhanced paint gloss",
                "Hydrophobic surface properties",
                "Easier maintenance",
                "Long-term paint protection",
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2.5 text-sm text-[#A1A8B3]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                onClick={() => handleBookServiceClick("Ceramic Coating")}
                className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#1677FF]/25"
              >
                Ask About Ceramic Coating
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Gallery Section with Lightbox */}
      <section id="gallery" className="py-24 bg-[#08090B]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
                Showcase Gallery
              </span>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
                Automotive Transformations
              </h2>
              <p className="text-xs text-[#A1A8B3] mt-2">
                * Stock photography displayed as visual placeholders until
                client project photos are uploaded.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveGalleryCategory(category)}
                  className={`text-xs font-medium px-4 py-2 rounded-full border transition-all ${
                    activeGalleryCategory === category
                      ? "bg-[#1677FF] border-[#1677FF] text-white"
                      : "bg-[#12151A] border-[#252A32] text-[#A1A8B3] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={() => setLightboxImage(item)}
                className="group relative h-72 rounded-xl overflow-hidden border border-[#252A32] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#08090B]/70 backdrop-blur-sm border border-[#252A32] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#63A4FF]">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-semibold text-white text-base mt-1">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-[#08090B]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#12151A] border border-[#252A32] text-white hover:text-[#1677FF]"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-xl overflow-hidden border border-[#252A32] bg-[#12151A]"
            >
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1677FF]">
                    {lightboxImage.category}
                  </span>
                  <h4 className="font-heading font-semibold text-white">
                    {lightboxImage.title}
                  </h4>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Why Choose Us */}
      <section
        id="about"
        className="py-24 bg-[#12151A] border-y border-[#252A32]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="rounded-2xl overflow-hidden border border-[#252A32]">
            <img
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80"
              alt="Professional automotive detailing"
              loading="lazy"
              className="w-full h-[460px] object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Why Choose Us
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-3 leading-tight">
              We Bring The Detailing To You.
            </h2>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: MapPin,
                  title: "Mobile Convenience",
                  text: "Professional detailing at your preferred location, subject to service-area availability.",
                },
                {
                  icon: Sparkles,
                  title: "Attention to Detail",
                  text: "A focus on the small details that make a difference.",
                },
                {
                  icon: Layers,
                  title: "Multiple Services",
                  text: "Interior, exterior, paint correction, ceramic coating, and more.",
                },
                {
                  icon: MessageSquare,
                  title: "Flexible Communication",
                  text: "Contact us directly to discuss your vehicle and detailing requirements.",
                },
                {
                  icon: CreditCard,
                  title: "Convenient Payments",
                  text: "Online payment options available.",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#08090B] border border-[#252A32] flex items-center justify-center shrink-0 mt-0.5">
                    <feature.icon className="w-5 h-5 text-[#1677FF]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-base">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#A1A8B3] mt-1">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. How It Works */}
      <section className="py-24 bg-[#08090B]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Simple Process
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Contact Us",
                text: "Reach out through Instagram DM or phone.",
              },
              {
                num: "02",
                title: "Choose Your Service",
                text: "Tell us your vehicle type and the detailing service you need.",
              },
              {
                num: "03",
                title: "Enjoy The Results",
                text: "Confirm your appointment and let us bring professional detailing to your location.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-8 rounded-xl bg-[#12151A] border border-[#252A32] relative overflow-hidden"
              >
                <span className="font-heading font-bold text-6xl text-[#1677FF]/15 absolute top-4 right-5 select-none">
                  {step.num}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
                  Step {step.num}
                </span>
                <h3 className="font-heading font-bold uppercase text-xl text-white mt-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#A1A8B3] mt-3 leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all"
            >
              Let's Get Your Car Looking Its Best
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Vehicle Types */}
      <section className="py-20 bg-[#12151A] border-y border-[#252A32]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Vehicles We Care For
            </span>
            <h2 className="font-heading font-bold uppercase text-2xl sm:text-3xl text-white mt-2">
              Every Ride Deserves Precision
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {VEHICLE_TYPES.map((vehicle) => (
              <div
                key={vehicle.name}
                className="group rounded-xl overflow-hidden bg-[#08090B] border border-[#252A32] hover:border-[#1677FF]/60 transition-colors text-center"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="py-3 px-2 font-heading text-xs sm:text-sm font-semibold text-white">
                  {vehicle.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Service Area Section */}
      <section className="py-24 bg-[#08090B]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              100% Mobile Service
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-3">
              We Come To You.
            </h2>
            <p className="text-[#A1A8B3] mt-4 leading-relaxed">
              Providing convenient mobile detailing throughout Raleigh, Cary, and
              surrounding North Carolina communities. We do not operate a public
              storefront—our service comes directly to your driveway or workplace.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              {["Raleigh, NC", "Cary, NC", "Nearby Communities"].map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12151A] border border-[#252A32] text-sm text-white"
                >
                  <MapPin className="w-4 h-4 text-[#1677FF]" />
                  {area}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-md transition-all"
            >
              Check Service Availability
            </a>
          </div>

          <div className="relative h-80 rounded-2xl bg-[#12151A] border border-[#252A32] overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1677FF_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-36 h-36 rounded-full bg-[#1677FF]/10 animate-ping" />
                <span className="absolute w-24 h-24 rounded-full bg-[#1677FF]/20" />
                <div className="w-14 h-14 rounded-full bg-[#1677FF] flex items-center justify-center shadow-lg shadow-[#1677FF]/40">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mt-6">
                Raleigh &amp; Cary Metro
              </h3>
              <p className="text-xs text-[#A1A8B3] mt-1">
                Mobile Detailing • North Carolina
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact & Booking Section */}
      <section
        id="contact"
        className="py-24 bg-[#12151A] border-t border-[#252A32]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
                Book Your Detail
              </span>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-3 leading-tight">
                Ready For That Showroom Finish?
              </h2>
              <p className="text-[#A1A8B3] mt-4 leading-relaxed">
                Tell us about your vehicle and the service you need. We'll help
                you arrange your detailing appointment.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="https://www.instagram.com/finallycardetailing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#08090B] border border-[#252A32] hover:border-[#1677FF] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#1677FF]/10 flex items-center justify-center">
                      <InstagramIcon className="w-5 h-5 text-[#1677FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A1A8B3]">Instagram DM</p>
                      <p className="font-heading font-semibold text-white">
                        @finallycardetailing
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#A1A8B3] group-hover:text-[#1677FF] transition-colors" />
                </a>

                <a
                  href="tel:17865188765"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#08090B] border border-[#252A32] hover:border-[#1677FF] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#1677FF]/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#1677FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A1A8B3]">Primary Phone</p>
                      <p className="font-heading font-semibold text-white">
                        1 (786) 518-8765
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#A1A8B3] group-hover:text-[#1677FF] transition-colors" />
                </a>

                <a
                  href="tel:19843810339"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#08090B] border border-[#252A32] hover:border-[#1677FF] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#1677FF]/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#1677FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A1A8B3]">Secondary Phone</p>
                      <p className="font-heading font-semibold text-white">
                        1 (984) 381-0339
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#A1A8B3] group-hover:text-[#1677FF] transition-colors" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8">
              <a
                href="https://www.instagram.com/finallycardetailing/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center bg-[#1677FF] hover:bg-[#1262D6] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded-md transition-colors"
              >
                Instagram
              </a>
              <a
                href="tel:17865188765"
                className="text-center bg-[#08090B] hover:bg-[#1B2028] border border-[#252A32] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded-md transition-colors"
              >
                Call Now
              </a>
              <a
                href="sms:17865188765"
                className="text-center bg-[#08090B] hover:bg-[#1B2028] border border-[#252A32] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded-md transition-colors"
              >
                Text Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#08090B] border border-[#252A32] rounded-2xl p-6 sm:p-8">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#1677FF]/15 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-8 h-8 text-[#1677FF]" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-white">
                  Request Drafted
                </h3>
                <p className="text-sm text-[#A1A8B3] max-w-md mt-3 leading-relaxed">
                  Since this website does not yet have a live backend connected,
                  please reach out directly via{" "}
                  <a
                    href="https://www.instagram.com/finallycardetailing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1677FF] underline"
                  >
                    Instagram DM
                  </a>{" "}
                  or call/text{" "}
                  <a
                    href="tel:17865188765"
                    className="text-[#1677FF] underline"
                  >
                    1 (786) 518-8765
                  </a>{" "}
                  to confirm your booking for{" "}
                  <span className="text-white font-medium">
                    {formData.service}
                  </span>
                  .
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#A1A8B3] hover:text-white underline"
                >
                  Fill Out Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-bold text-lg text-white">
                    Booking Inquiry Form
                  </h3>
                  {selectedService && (
                    <span className="text-[11px] text-[#63A4FF] bg-[#1677FF]/10 px-2.5 py-1 rounded-full">
                      {selectedService}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="John Doe"
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white placeholder-[#525A66] focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="1 (984) 000-0000"
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white placeholder-[#525A66] focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Vehicle Type
                    </label>
                    <select
                      value={formData.vehicleType}
                      onChange={(e) =>
                        setFormData({ ...formData, vehicleType: e.target.value })
                      }
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                    >
                      {VEHICLE_TYPES.map((v) => (
                        <option key={v.name} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Vehicle Make &amp; Model *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.makeModel}
                      onChange={(e) =>
                        setFormData({ ...formData, makeModel: e.target.value })
                      }
                      placeholder="e.g. Porsche 911"
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white placeholder-[#525A66] focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Desired Service
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A8B3] mb-1.5">
                      Preferred Appointment Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#A1A8B3] mb-1.5">
                    Service Location (City / Neighborhood) *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="Raleigh or Cary, NC"
                    className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white placeholder-[#525A66] focus:outline-none focus:border-[#1677FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A1A8B3] mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share any vehicle condition notes or questions..."
                    className="w-full bg-[#12151A] border border-[#252A32] rounded-lg px-4 py-3 text-sm text-white placeholder-[#525A66] focus:outline-none focus:border-[#1677FF] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] py-4 rounded-md transition-all shadow-lg shadow-[#1677FF]/25"
                >
                  Prepare Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 12. FAQ Accordion */}
      <section className="py-24 bg-[#08090B]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Questions &amp; Answers
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#12151A] border border-[#252A32] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-white pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1677FF] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-[#A1A8B3] leading-relaxed border-t border-[#252A32]/60 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-[#08090B] border-t border-[#252A32] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="p-8 rounded-2xl bg-[#12151A] border border-[#252A32] flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
            <div>
              <h3 className="font-heading font-bold uppercase text-xl sm:text-2xl text-white">
                Your Vehicle Deserves The Finally Touch.
              </h3>
              <p className="text-sm text-[#A1A8B3] mt-1">
                Professional mobile car detailing across Raleigh, Cary &amp;
                surrounding NC communities.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 bg-[#1677FF] hover:bg-[#1262D6] text-white text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-md transition-all"
            >
              Book Your Detail
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#252A32]">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#1677FF] flex items-center justify-center">
                  <Car className="w-4 h-4 text-white" />
                </div>
                <span className="font-heading font-bold tracking-[0.14em] uppercase text-white">
                  FINALLY CAR DETAILING
                </span>
              </div>
              <p className="text-xs text-[#A1A8B3] leading-relaxed">
                Premium mobile automotive detailing bringing showroom-quality
                care directly to your driveway in Raleigh, Cary, and nearby
                North Carolina communities.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs text-[#A1A8B3] hover:text-[#1677FF] transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="text-xs text-[#A1A8B3] hover:text-[#1677FF] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Contact &amp; Area
              </h4>
              <ul className="space-y-3 text-xs text-[#A1A8B3]">
                <li>
                  <a
                    href="https://www.instagram.com/finallycardetailing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#1677FF]" />
                    @finallycardetailing
                  </a>
                </li>
                <li>
                  <a
                    href="tel:17865188765"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1677FF]" />
                    1 (786) 518-8765
                  </a>
                </li>
                <li>
                  <a
                    href="tel:19843810339"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1677FF]" />
                    1 (984) 381-0339
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#1677FF] shrink-0" />
                  Raleigh, Cary &amp; Surrounding NC
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A1A8B3]">
            <p>
              &copy; {new Date().getFullYear()} Finally Car Detailing. All
              rights reserved.
            </p>
            <p>Mobile Automotive Detailing • North Carolina</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;