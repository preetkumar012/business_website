import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Clapperboard,
  Code2,
  Compass,
  Menu,
  Megaphone,
  Moon,
  Palette,
  Sun,
  Target,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { ContactSection } from "@/components/agency/contact-form";
import { PortfolioSection } from "@/components/agency/portfolio-section";
import { ServiceLocationsSection, TeamSection } from "@/components/agency/team-locations-section";
import { TestimonialsSection } from "@/components/agency/testimonials-section";
import { FloatingWhatsAppButton } from "@/components/agency/whatsapp-button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { agencyConfig, buildWhatsAppUrl } from "@/lib/agency-config";
import { missionAndVision, whyChooseUsItems } from "@/lib/agency-data";
import { useTheme } from "@/lib/theme";

type ServiceGroup = {
  name: string;
  count: number;
  description: string;
  icon: LucideIcon;
  examples: string[];
};

const serviceGroups: ServiceGroup[] = [
  {
    name: "Branding & creative design",
    count: 9,
    description:
      "Distinctive identities and creative systems built to make your business recognizable.",
    icon: Palette,
    examples: ["Brand identity", "Logo design", "Packaging", "Social graphics"],
  },
  {
    name: "Video & motion",
    count: 8,
    description: "Motion-led stories, explainers and edits that bring a product or idea to life.",
    icon: Clapperboard,
    examples: ["Motion graphics", "Explainers", "Product video", "Short-form edits"],
  },
  {
    name: "Publishing & digital design",
    count: 10,
    description: "Thoughtful editorial, product and interface design across every screen and format.",
    icon: BookOpen,
    examples: ["UI/UX", "Product design", "E-books", "Editorial layout"],
  },
  {
    name: "Digital marketing & SEO",
    count: 10,
    description: "Search, content and campaign foundations shaped around your real business goals.",
    icon: Megaphone,
    examples: ["SEO audits", "Content strategy", "Paid campaigns", "Conversion work"],
  },
  {
    name: "Website & app development",
    count: 10,
    description:
      "Accessible, responsive digital products made for customers and the teams behind them.",
    icon: Code2,
    examples: ["Websites", "E-commerce", "Web apps", "Mobile apps"],
  },
  {
    name: "Software, CRM & technology",
    count: 10,
    description:
      "Custom systems and automation that connect the moving parts of your operation.",
    icon: Workflow,
    examples: ["Custom software", "CRM", "Automation", "Integrations"],
  },
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "NestJS",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "WordPress",
  "Figma",
];

const processSteps = [
  ["01", "Discover", "Understand the people, purpose and opportunity."],
  ["02", "Plan", "Set the scope, milestones and right-sized approach."],
  ["03", "Design", "Shape the experience and test the important decisions."],
  ["04", "Develop", "Build the product with clarity and care."],
  ["05", "Test", "Review details, accessibility and real-world behavior."],
  ["06", "Launch", "Prepare the handoff and release with confidence."],
  ["07", "Support", "Keep improving as your business moves forward."],
];

const pricingPackages = [
  [
    "A clear first step",
    "Starter",
    "A focused digital foundation for a new idea, service or small team.",
  ],
  [
    "Room to grow",
    "Professional",
    "A considered multi-page experience with a more tailored set of needs.",
  ],
  [
    "Built around the business",
    "Business",
    "Connected design and technology for established workflows and teams.",
  ],
  [
    "Designed from the ground up",
    "Enterprise / Custom",
    "A bespoke engagement shaped around scale, complexity and stakeholders.",
  ],
];

const faqs = [
  {
    question: "How do we start a project?",
    answer:
      "Share what you are trying to achieve, the people it is for and anything already in motion. We will clarify the scope together before recommending a path.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "The right budget depends on the scope, content, integrations and delivery needs. We provide a clear, tailored estimate after understanding the work—there are no one-size-fits-all promises here.",
  },
  {
    question: "How long does development take?",
    answer:
      "Timing follows the agreed scope, review cadence and any third-party dependencies. We map milestones during planning and keep the schedule visible as work progresses.",
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. Ongoing support can be discussed around the product, its technical stack and the level of care your team needs after launch.",
  },
  {
    question: "Can you build custom applications?",
    answer:
      "Yes. We work across websites, web applications, mobile experiences, internal tools, CRM workflows and custom software.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We can collaborate remotely with teams in different regions, with meeting times and communication agreed around the project.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "Payment terms and available methods are confirmed in the proposal before work begins, so expectations are clear on both sides.",
  },
];

const insights = [
  ["Digital strategy", "A better brief starts with the problem, not the deliverable."],
  ["Product thinking", "What makes an interface feel clear before it feels clever?"],
  ["Business systems", "Finding the right first workflow to automate."],
];

const primaryNavigation = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Pricing", "#pricing"],
  ["Team", "#team"],
  ["Insights", "#insights"],
];

function dispatchContactIntent(detail?: { service?: string; budget?: string }) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("northstar:contact", { detail }));
}

function BrandLockup() {
  return (
    <a className="brand-lockup" href="#top" aria-label="Northstar Digital home">
      <span className="brand-mark" aria-hidden="true">
        N
      </span>
      <span className="brand-name">
        Northstar
        <span className="brand-caption">Digital studio</span>
      </span>
    </a>
  );
}

function AgencyHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const closeMenus = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-inner">
        <BrandLockup />
        <nav className="desktop-navigation" aria-label="Main navigation">
          {primaryNavigation.slice(0, 1).map(([label, href]) => (
            <a className="nav-link" href={href} key={label}>
              {label}
            </a>
          ))}
          <div className="services-menu-wrap">
            <Button
              className="services-trigger"
              variant="ghost"
              aria-expanded={servicesOpen}
              aria-controls="services-mega-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services <ChevronDown aria-hidden="true" size={14} />
            </Button>
            <div id="services-mega-menu" className={`mega-menu${servicesOpen ? " is-open" : ""}`}>
              {serviceGroups.map((group) => (
                <div key={group.name}>
                  <a className="mega-category-title" href="#services" onClick={closeMenus}>
                    {group.name}
                  </a>
                  <div className="mega-service-list">
                    {group.examples.slice(0, 3).map((service) => (
                      <a href="#services" key={service} onClick={closeMenus}>
                        {service}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {primaryNavigation.slice(1).map(([label, href]) => (
            <a className="nav-link" href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={16} />
            ) : (
              <Moon aria-hidden="true" size={16} />
            )}
          </button>
          <Button asChild className="button-primary header-cta" size="sm">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                dispatchContactIntent();
              }}
            >
              Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </Button>
          <Button
            className="mobile-menu-trigger"
            variant="ghost"
            size="icon"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <nav className="mobile-navigation" aria-label="Mobile navigation">
          <a href="#about" onClick={closeMenus}>
            About
          </a>
          <a href="#mission-vision" onClick={closeMenus}>
            Mission &amp; Vision
          </a>
          <a href="#services" onClick={closeMenus}>
            Services
          </a>
          <div className="mobile-service-heading">Explore by discipline</div>
          <div className="mobile-service-links">
            {serviceGroups.map((group) => (
              <a href="#services" key={group.name} onClick={closeMenus}>
                {group.name}
              </a>
            ))}
          </div>
          <a href="#work" onClick={closeMenus}>
            Portfolio
          </a>
          <a href="#pricing" onClick={closeMenus}>
            Pricing
          </a>
          <a href="#process" onClick={closeMenus}>
            Our process
          </a>
          <a href="#team" onClick={closeMenus}>
            Team
          </a>
          <a href="#locations" onClick={closeMenus}>
            Locations
          </a>
          <a href="#insights" onClick={closeMenus}>
            Insights
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              closeMenus();
              dispatchContactIntent();
            }}
          >
            Contact
          </a>
          <div className="mobile-theme-row">
            <span>Theme ({theme === "dark" ? "Dark" : "Light"})</span>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" size={16} />
              ) : (
                <Moon aria-hidden="true" size={16} />
              )}
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function SectionHeading({
  kicker,
  children,
  description,
}: {
  kicker: string;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <div>
      <span className="section-kicker">{kicker}</span>
      <h2 className="section-heading">{children}</h2>
      {description ? <p className="section-intro">{description}</p> : null}
    </div>
  );
}

function AgencyFooter() {
  return (
    <footer className="site-footer">
      <div className="section-inner">
        <div className="footer-main">
          <div className="footer-about">
            <BrandLockup />
            <p>
              Design, technology and strategy for businesses ready to move forward—one thoughtful
              step at a time.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Serving Delhi, Noida, Gurugram, Ghaziabad &amp; Greater Noida.
            </p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <nav aria-label="Footer navigation">
              <a href="#about">About us</a>
              <a href="#mission-vision">Mission &amp; Vision</a>
              <a href="#services">Services</a>
              <a href="#work">Our work</a>
              <a href="#process">Our process</a>
              <a href="#pricing">Pricing approach</a>
              <a href="#team">Meet our team</a>
              <a href="#locations">Service locations</a>
              <a href="#insights">Insights</a>
            </nav>
          </div>
          <div className="footer-column">
            <h3>What we do</h3>
            <nav aria-label="Service categories">
              {serviceGroups.map((group) => (
                <a href="#services" key={group.name}>
                  {group.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-column">
            <h3>Start here</h3>
            <nav aria-label="Get in touch">
              <a href="#contact">Start a project</a>
              <a href="#faq">Frequently asked questions</a>
              <a href="#contact">Get a quote</a>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp inquiry
              </a>
              <a href={`mailto:${agencyConfig.contactEmail}`}>Email studio</a>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Northstar Digital. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#contact">Privacy</a>
            <a href="#contact">Terms</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="agency-site" id="top">
      <AgencyHeader />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media-backdrop" aria-hidden="true">
            {agencyConfig.heroVideoUrl && !videoFailed ? (
              <video
                className="hero-video-layer"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/northstar-hero.png"
                onError={() => setVideoFailed(true)}
              >
                <source src={agencyConfig.heroVideoUrl} type="video/mp4" />
              </video>
            ) : null}
            <div className="hero-tech-grid" />
            <div className="hero-orb hero-orb-primary" />
            <div className="hero-orb hero-orb-violet" />
          </div>

          <div className="hero-inner">
            <span className="eyebrow">
              <span className="eyebrow-mark" /> Your complete digital growth partner
            </span>
            <h1 id="hero-title">
              We build digital experiences that move <span>businesses forward.</span>
            </h1>
            <p className="hero-copy">
              From thoughtful brand design and high-performing websites to powerful applications and
              business software, we turn ideas into useful digital experiences.
            </p>
            <div className="hero-actions">
              <Button asChild className="button-primary" size="lg">
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    dispatchContactIntent();
                  }}
                >
                  Start a project <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild className="button-secondary" size="lg" variant="outline">
                <a href="#work">
                  Explore our work <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="hero-signal" aria-label="How we help">
              <span>Strategy</span>
              <span>Design</span>
              <span>Technology</span>
              <span>Growth</span>
            </div>
          </div>
          <div className="hero-note">
            <ArrowDown aria-hidden="true" size={14} /> Scroll to explore
          </div>
        </section>

        <section className="section intro-section" id="about">
          <div className="section-inner">
            <div className="intro-grid" data-reveal>
              <div className="intro-aside">
                <strong>From ideas to digital reality</strong>
                One partner across the parts that matter.
              </div>
              <div>
                <SectionHeading kicker="A little about us">
                  More than an agency. <em>Your digital growth partner.</em>
                </SectionHeading>
                <p className="intro-copy">
                  We bring design, technology, strategy and creativity into one connected practice.
                  The result is a clearer path from the first idea to a digital product your
                  customers can use and your business can grow with.
                </p>
              </div>
            </div>

            <div className="mission-vision-grid" id="mission-vision">
              <article className="mission-card card-3d-surface" data-reveal data-reveal-delay="1">
                <div className="mission-card-kicker">
                  <Target aria-hidden="true" size={15} />
                  <span>{missionAndVision.mission.kicker}</span>
                </div>
                <h3>{missionAndVision.mission.title}</h3>
                <p>{missionAndVision.mission.description}</p>
              </article>

              <article className="mission-card card-3d-surface" data-reveal data-reveal-delay="2">
                <div className="mission-card-kicker">
                  <Compass aria-hidden="true" size={15} />
                  <span>{missionAndVision.vision.kicker}</span>
                </div>
                <h3>{missionAndVision.vision.title}</h3>
                <p>{missionAndVision.vision.description}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading
                kicker="One joined-up team"
                description="Bring us a single challenge or a bigger digital ambition. We can help connect the pieces."
              >
                Everything your business needs to go <em>digital.</em>
              </SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a href="#contact">
                  Explore services <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="service-grid">
              {serviceGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <article className="service-item card-3d-surface" data-reveal key={group.name}>
                    <div className="service-topline">
                      <span>0{index + 1} / 06</span>
                      <span>{group.count} capabilities</span>
                    </div>
                    <div className="service-icon">
                      <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                    </div>
                    <h3>{group.name}</h3>
                    <p>{group.description}</p>
                    <a
                      className="service-link"
                      href="#contact"
                      onClick={(event) => {
                        event.preventDefault();
                        dispatchContactIntent({ service: group.name });
                      }}
                    >
                      Explore services <ArrowRight aria-hidden="true" size={14} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <PortfolioSection onDiscussProject={(category) => dispatchContactIntent({ service: category })} />

        <section className="section" id="why">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="Why choose us">
                Good work comes from <em>clear thinking.</em>
              </SectionHeading>
              <p className="section-intro">
                Creative ambition matters. So does a dependable way to get from idea to launch.
              </p>
            </div>
            <div className="value-grid">
              {whyChooseUsItems.map(([number, title, description]) => (
                <article className="value-item" data-reveal key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="technology">
          <div className="section-inner" data-reveal>
            <SectionHeading kicker="Tools, chosen with intent">
              The right tools for <em>the right work.</em>
            </SectionHeading>
            <p className="section-intro">
              A selection of technologies and platforms we work with. No logos imply endorsement or
              certification.
            </p>
          </div>
          <div className="tech-band" aria-label="Technologies used across our work">
            <div className="tech-track">
              {[...technologies, ...technologies].map((technology, index) => (
                <span
                  className="tech-wordmark"
                  aria-hidden={index >= technologies.length}
                  key={`${technology}-${index}`}
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="section-inner">
            <div data-reveal>
              <SectionHeading kicker="A clear path, together">
                From first conversation to <em>what’s next.</em>
              </SectionHeading>
              <p className="section-intro">
                A flexible process with enough structure to keep the work clear and enough room to
                make it better.
              </p>
            </div>
            <div className="process-list">
              {processSteps.map(([number, title, description]) => (
                <article className="process-step" data-reveal key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TeamSection />

        <section className="section" id="pricing">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="A straightforward start">
                Clear scope before <em>any numbers.</em>
              </SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    dispatchContactIntent();
                  }}
                >
                  Talk through your brief <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="pricing-grid">
              {pricingPackages.map(([caption, name, description]) => (
                <article className="pricing-item card-3d-surface" data-reveal key={name}>
                  <span>{caption}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <p className="pricing-note">
              <Check aria-hidden="true" size={16} /> Every engagement is scoped to the work. We share
              a tailored estimate and clear assumptions before anything begins.
            </p>
          </div>
        </section>

        <ServiceLocationsSection />

        <TestimonialsSection />

        <section className="section" id="faq">
          <div className="section-inner faq-layout">
            <div data-reveal>
              <SectionHeading kicker="A few useful answers">
                Good questions, <em>straight answers.</em>
              </SectionHeading>
              <p className="section-intro">
                If you are weighing up a project, start here. We can work through the details
                together.
              </p>
            </div>
            <Accordion className="faq-list" type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem value={`faq-${index}`} key={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="section" id="insights">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="Notes from the studio">
                Ideas worth <em>thinking through.</em>
              </SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    dispatchContactIntent();
                  }}
                >
                  Explore insights <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="insight-grid">
              {insights.map(([category, title]) => (
                <article className="insight-item" data-reveal key={title}>
                  <span>{category}</span>
                  <h3>{title}</h3>
                  <a
                    className="insight-link"
                    href="#contact"
                    onClick={(event) => {
                      event.preventDefault();
                      dispatchContactIntent();
                    }}
                  >
                    Discuss this with us <ArrowRight aria-hidden="true" size={13} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <AgencyFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
