import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brush,
  Check,
  ChevronDown,
  Clapperboard,
  Code2,
  Layers3,
  Menu,
  Megaphone,
  MoveUpRight,
  Palette,
  ShieldCheck,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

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
    description: "Distinctive identities and creative systems built to make your business recognizable.",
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
    description: "Accessible, responsive digital products made for customers and the teams behind them.",
    icon: Code2,
    examples: ["Websites", "E-commerce", "Web apps", "Mobile apps"],
  },
  {
    name: "Software, CRM & technology",
    count: 10,
    description: "Custom systems and automation that connect the moving parts of your operation.",
    icon: Workflow,
    examples: ["Custom software", "CRM", "Automation", "Integrations"],
  },
];

const values = [
  ["01", "End-to-end thinking", "One joined-up team from early direction through design, build and launch."],
  ["02", "Experienced delivery", "Clear milestones and considered technical choices keep work moving."],
  ["03", "Design with purpose", "Every interaction earns its place and supports a meaningful user goal."],
  ["04", "Modern foundations", "We choose dependable tools to fit the problem—not technology for its own sake."],
  ["05", "Open communication", "You see decisions, progress and trade-offs as they happen."],
  ["06", "Support beyond launch", "We can stay involved as your product, team and needs evolve."],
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
  ["A clear first step", "Starter", "A focused digital foundation for a new idea, service or small team."],
  ["Room to grow", "Professional", "A considered multi-page experience with a more tailored set of needs."],
  ["Built around the business", "Business", "Connected design and technology for established workflows and teams."],
  ["Designed from the ground up", "Enterprise / Custom", "A bespoke engagement shaped around scale, complexity and stakeholders."],
];

const faqs = [
  {
    question: "How do we start a project?",
    answer: "Share what you are trying to achieve, the people it is for and anything already in motion. We will clarify the scope together before recommending a path.",
  },
  {
    question: "How much does a website cost?",
    answer: "The right budget depends on the scope, content, integrations and delivery needs. We provide a clear, tailored estimate after understanding the work—there are no one-size-fits-all promises here.",
  },
  {
    question: "How long does development take?",
    answer: "Timing follows the agreed scope, review cadence and any third-party dependencies. We map milestones during planning and keep the schedule visible as work progresses.",
  },
  {
    question: "Do you provide maintenance?",
    answer: "Yes. Ongoing support can be discussed around the product, its technical stack and the level of care your team needs after launch.",
  },
  {
    question: "Can you build custom applications?",
    answer: "Yes. We work across websites, web applications, mobile experiences, internal tools, CRM workflows and custom software.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. We can collaborate remotely with teams in different regions, with meeting times and communication agreed around the project.",
  },
  {
    question: "What payment methods are supported?",
    answer: "Payment terms and available methods are confirmed in the proposal before work begins, so expectations are clear on both sides.",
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
  ["Insights", "#insights"],
];

function BrandLockup() {
  return (
    <a className="brand-lockup" href="#top" aria-label="Northstar Digital home">
      <span className="brand-mark" aria-hidden="true">N</span>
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
            <a className="nav-link" href={href} key={label}>{label}</a>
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
                  <a className="mega-category-title" href="#services" onClick={closeMenus}>{group.name}</a>
                  <div className="mega-service-list">
                    {group.examples.slice(0, 3).map((service) => (
                      <a href="#services" key={service} onClick={closeMenus}>{service}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {primaryNavigation.slice(1).map(([label, href]) => (
            <a className="nav-link" href={href} key={label}>{label}</a>
          ))}
        </nav>
        <Button asChild className="button-primary header-cta" size="sm">
          <a href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" size={15} /></a>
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
      {mobileOpen ? (
        <nav className="mobile-navigation" aria-label="Mobile navigation">
          <a href="#about" onClick={closeMenus}>About</a>
          <a href="#services" onClick={closeMenus}>Services</a>
          <div className="mobile-service-heading">Explore by discipline</div>
          <div className="mobile-service-links">
            {serviceGroups.map((group) => (
              <a href="#services" key={group.name} onClick={closeMenus}>{group.name}</a>
            ))}
          </div>
          <a href="#work" onClick={closeMenus}>Portfolio</a>
          <a href="#pricing" onClick={closeMenus}>Pricing</a>
          <a href="#process" onClick={closeMenus}>Our process</a>
          <a href="#insights" onClick={closeMenus}>Insights</a>
          <a href="#contact" onClick={closeMenus}>Contact</a>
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
            <p>Design, technology and strategy for businesses ready to move forward—one thoughtful step at a time.</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <nav aria-label="Footer navigation">
              <a href="#about">About us</a>
              <a href="#services">Services</a>
              <a href="#work">Our work</a>
              <a href="#process">Our process</a>
              <a href="#pricing">Pricing approach</a>
              <a href="#insights">Insights</a>
            </nav>
          </div>
          <div className="footer-column">
            <h3>What we do</h3>
            <nav aria-label="Service categories">
              {serviceGroups.map((group) => <a href="#services" key={group.name}>{group.name}</a>)}
            </nav>
          </div>
          <div className="footer-column">
            <h3>Start here</h3>
            <nav aria-label="Get in touch">
              <a href="#contact">Start a project</a>
              <a href="#faq">Frequently asked questions</a>
              <a href="#contact">Get a quote</a>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Northstar Digital. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#contact">Privacy</a>
            <a href="#contact">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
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
          <div className="hero-inner">
            <span className="eyebrow"><span className="eyebrow-mark" /> Your complete digital growth partner</span>
            <h1 id="hero-title">We build digital experiences that move <span>businesses forward.</span></h1>
            <p className="hero-copy">From thoughtful brand design and high-performing websites to powerful applications and business software, we turn ideas into useful digital experiences.</p>
            <div className="hero-actions">
              <Button asChild className="button-primary" size="lg">
                <a href="#contact">Start a project <ArrowUpRight aria-hidden="true" /></a>
              </Button>
              <Button asChild className="button-secondary" size="lg" variant="outline">
                <a href="#work">Explore our work <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="hero-signal" aria-label="How we help">
              <span>Strategy</span><span>Design</span><span>Technology</span><span>Growth</span>
            </div>
          </div>
          <div className="hero-note"><ArrowDown aria-hidden="true" size={14} /> Scroll to explore</div>
        </section>

        <section className="section intro-section" id="about">
          <div className="section-inner intro-grid" data-reveal>
            <div className="intro-aside">
              <strong>From ideas to digital reality</strong>
              One partner across the parts that matter.
            </div>
            <div>
              <SectionHeading kicker="A little about us">More than an agency. <em>Your digital growth partner.</em></SectionHeading>
              <p className="intro-copy">We bring design, technology, strategy and creativity into one connected practice. The result is a clearer path from the first idea to a digital product your customers can use and your business can grow with.</p>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="One joined-up team" description="Bring us a single challenge or a bigger digital ambition. We can help connect the pieces.">Everything your business needs to go <em>digital.</em></SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a href="#contact">Explore services <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="service-grid">
              {serviceGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <article className="service-item" data-reveal key={group.name}>
                    <div className="service-topline">
                      <span>0{index + 1} / 06</span>
                      <span>{group.count} capabilities</span>
                    </div>
                    <div className="service-icon"><Icon aria-hidden="true" size={20} strokeWidth={1.6} /></div>
                    <h3>{group.name}</h3>
                    <p>{group.description}</p>
                    <a className="service-link" href="#contact">Explore services <ArrowRight aria-hidden="true" size={14} /></a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="Selected concepts" description="A glimpse of the kinds of digital worlds we like to make—clearly marked concept work, not client engagements.">Ideas, given a <em>digital form.</em></SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a href="#contact">Discuss a project <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="work-layout" data-reveal>
              <div className="work-image-frame">
                <img src="/images/northstar-hero.png" alt="Self-initiated concept showcase of web, dashboard and commerce interfaces across desktop and mobile screens" loading="lazy" />
                <span className="concept-stamp">Self-initiated concept</span>
              </div>
              <div className="work-copy">
                <span className="work-category">Digital product / Interface exploration</span>
                <h3>One visual system. Many ways to move.</h3>
                <p>A concept study exploring how a coherent design language can flex across an editorial destination, an operational dashboard and a commerce experience.</p>
                <div className="work-tags" aria-label="Tools represented in this concept">
                  <span>Product design</span><span>Responsive web</span><span>Design systems</span>
                </div>
                <p className="work-footnote">This is a studio concept, not a commissioned client case study.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="why">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="Why work with us">Good work comes from <em>clear thinking.</em></SectionHeading>
              <p className="section-intro">Creative ambition matters. So does a dependable way to get from idea to launch.</p>
            </div>
            <div className="value-grid">
              {values.map(([number, title, description]) => (
                <article className="value-item" data-reveal key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="technology">
          <div className="section-inner" data-reveal>
            <SectionHeading kicker="Tools, chosen with intent">The right tools for <em>the right work.</em></SectionHeading>
            <p className="section-intro">A selection of technologies and platforms we work with. No logos imply endorsement or certification.</p>
          </div>
          <div className="tech-band" aria-label="Technologies used across our work">
            <div className="tech-track">
              {[...technologies, ...technologies].map((technology, index) => (
                <span className="tech-wordmark" aria-hidden={index >= technologies.length} key={`${technology}-${index}`}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="section-inner">
            <div data-reveal>
              <SectionHeading kicker="A clear path, together">From first conversation to <em>what’s next.</em></SectionHeading>
              <p className="section-intro">A flexible process with enough structure to keep the work clear and enough room to make it better.</p>
            </div>
            <div className="process-list">
              {processSteps.map(([number, title, description]) => (
                <article className="process-step" data-reveal key={number}>
                  <span>{number}</span><h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="A straightforward start">Clear scope before <em>any numbers.</em></SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a href="#contact">Talk through your brief <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="pricing-grid">
              {pricingPackages.map(([caption, name, description]) => (
                <article className="pricing-item" data-reveal key={name}>
                  <span>{caption}</span><h3>{name}</h3><p>{description}</p>
                </article>
              ))}
            </div>
            <p className="pricing-note"><Check aria-hidden="true" size={16} /> Every engagement is scoped to the work. We share a tailored estimate and clear assumptions before anything begins.</p>
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="section-inner">
            <div className="section-heading-row" data-reveal>
              <SectionHeading kicker="Client perspectives">Real voices, <em>when they’re ready.</em></SectionHeading>
            </div>
            <div className="testimonial-empty" data-reveal>
              <blockquote>“The best proof is work our clients are happy to put their name beside.”</blockquote>
              <p>Customer testimonials have not been added yet. We will only publish feedback shared and approved by real clients.</p>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="section-inner faq-layout">
            <div data-reveal>
              <SectionHeading kicker="A few useful answers">Good questions, <em>straight answers.</em></SectionHeading>
              <p className="section-intro">If you are weighing up a project, start here. We can work through the details together.</p>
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
              <SectionHeading kicker="Notes from the studio">Ideas worth <em>thinking through.</em></SectionHeading>
              <Button asChild className="button-link" variant="link">
                <a href="#contact">Explore insights <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <div className="insight-grid">
              {insights.map(([category, title]) => (
                <article className="insight-item" data-reveal key={title}>
                  <span>{category}</span>
                  <h3>{title}</h3>
                  <a className="insight-link" href="#contact">Discuss this with us <ArrowRight aria-hidden="true" size={13} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div className="section-inner contact-inner" data-reveal>
            <div>
              <span className="section-kicker">A good place to begin</span>
              <h2 className="section-heading">Have an idea? <em>Let’s make it happen.</em></h2>
              <p className="section-intro">Tell us what you are planning. Let’s build something meaningful together.</p>
            </div>
            <Button className="button-primary" size="lg" onClick={() => window.dispatchEvent(new CustomEvent("northstar:contact"))}>
              Start your project <MoveUpRight aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>
      <AgencyFooter />
    </div>
  );
}