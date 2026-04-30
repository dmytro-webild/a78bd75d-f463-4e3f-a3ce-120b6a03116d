"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmall"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Kodra Plumbing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Kodra Plumbing NY"
      description="Expert plumbing services for your home and business across New York. Trusted, fast, and reliable."
      buttons={[
        {
          text: "Book Now",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55595.jpg",
          imageAlt: "Plumber working",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721531.jpg",
          imageAlt: "Pipe repair",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wrench-flexible-connector-dark-table_23-2147772298.jpg",
          imageAlt: "Professional plumbing tools",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/urban-architecture-black-white-from-new-york-city-manhattan_649448-2215.jpg",
          imageAlt: "NY City context",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-maintenance-workers-stand-each-other-keep-hands-folded-raise-eyebrows-bewilderment_273609-8772.jpg",
          imageAlt: "Emergency response",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721538.jpg",
          imageAlt: "Pipe fitting",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Quality Plumbing for New York"
      description={[
        "With over 15 years of experience, Kodra Plumbing offers top-tier repair and maintenance services throughout the five boroughs. We prioritize customer satisfaction and clear communication.",
        "Our licensed team handles everything from pipe leaks to total kitchen and bathroom remodeling. Trust us to keep your systems running smoothly.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Emergency Repairs",
          description: "24/7 support for leaks and pipe bursts when you need them most.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-surprised-male-worker-uniform-with-clocks-blue_179666-30355.jpg",
          imageAlt: "Emergency repair",
        },
        {
          title: "Licensed Installations",
          description: "Expert installation of sinks, toilets, and modern water heating systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-her-workshop-creative-invention_23-2149067189.jpg",
          imageAlt: "Installation service",
        },
        {
          title: "Preventive Maintenance",
          description: "Regular inspections to avoid costly repairs and prolong system life.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990730.jpg",
          imageAlt: "Preventive maintenance",
        },
      ]}
      title="Our Specialized Services"
      description="We offer a wide range of plumbing solutions to meet your home needs efficiently."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Our Impact"
      tag="Trusted Professional"
      metrics={[
        {
          id: "m1",
          value: "15+",
          description: "Years of experience",
        },
        {
          id: "m2",
          value: "2.5k",
          description: "Successful projects",
        },
        {
          id: "m3",
          value: "100%",
          description: "Licensed technicians",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah_ny",
          testimonial: "Kodra came out fast when we had a leak. Professional and honest pricing.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-woman-chatting_23-2149358475.jpg",
        },
        {
          id: "2",
          name: "Michael R.",
          handle: "@miker",
          testimonial: "Excellent work installing our new water heater. Very clean installation.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-as-plumber_23-2150746308.jpg",
        },
        {
          id: "3",
          name: "Emily D.",
          handle: "@emilyd",
          testimonial: "Friendly team and high quality service. Definitely my go-to for plumbing.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-teaching-her-grandfather-how-use-laptop_1157-29763.jpg",
        },
        {
          id: "4",
          name: "David W.",
          handle: "@dwilliams",
          testimonial: "Very satisfied with their maintenance check. Saved us from a major problem.",
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721550.jpg",
        },
        {
          id: "5",
          name: "Linda M.",
          handle: "@lindam",
          testimonial: "Fast, reliable, and thorough work. Thank you Kodra!",
          imageSrc: "http://img.b2bpic.net/free-photo/barista-smiling-smartphone-counter-coffee-shop_23-2148326694.jpg",
        },
      ]}
      title="Trusted by NY Homeowners"
      description="See why our customers consistently rate us five stars for service and reliability."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Are you licensed?",
          content: "Yes, all our technicians are fully licensed and insured in New York.",
        },
        {
          id: "q2",
          title: "Do you do weekend service?",
          content: "We offer weekend appointments and have 24/7 emergency support available.",
        },
        {
          id: "q3",
          title: "How is pricing calculated?",
          content: "We provide upfront estimates after assessing the specific plumbing issue at your property.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-happy-woman-talking-waitress-cafe_637285-8070.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Answers to common plumbing concerns to help you better understand your needs."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "PlumbSafe Supply",
        "NY Repair Alliance",
        "City Plumbing Pros",
        "Metro Maintenance Group",
        "Reliable Valve Corp",
        "Urban Pipe Systems",
        "New York Service Network",
      ]}
      title="Industry Partnerships"
      description="We are proud to work with leading plumbing material suppliers and construction networks."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Now"
      title="Ready to get started?"
      description="Contact us today for a consultation or to schedule a service visit for your home."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Kodra Plumbing"
      copyrightText="© 2025 Kodra Plumbing NY. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
