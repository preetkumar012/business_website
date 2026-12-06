import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, ExternalLink, FileText } from "lucide-react";

import { FallbackImage } from "@/components/agency/fallback-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/lib/agency-data";

export function PortfolioSection({
  onDiscussProject,
}: {
  onDiscussProject: (serviceHint?: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return portfolioProjects;
    }
    return portfolioProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section" id="work">
      <div className="section-inner">
        <div className="section-heading-row" data-reveal>
          <div>
            <span className="section-kicker">Selected concepts</span>
            <h2 className="section-heading">
              Ideas, given a <em>digital form.</em>
            </h2>
            <p className="section-intro">
              A glimpse of the kinds of digital worlds we like to make—clearly marked concept work,
              not client engagements.
            </p>
          </div>
          <Button asChild className="button-link" variant="link">
            <a href="#contact">
              Discuss a project <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="work-layout" data-reveal>
          <div className="work-image-frame">
            <FallbackImage
              src="/images/northstar-hero.png"
              alt="Self-initiated concept showcase of web, dashboard and commerce interfaces across desktop and mobile screens"
              loading="lazy"
            />
            <span className="concept-stamp">Self-initiated concept</span>
          </div>
          <div className="work-copy">
            <span className="work-category">Digital product / Interface exploration</span>
            <h3>One visual system. Many ways to move.</h3>
            <p>
              A concept study exploring how a coherent design language can flex across an editorial
              destination, an operational dashboard and a commerce experience.
            </p>
            <div className="work-tags" aria-label="Tools represented in this concept">
              <span>Product design</span>
              <span>Responsive web</span>
              <span>Design systems</span>
            </div>
            <p className="work-footnote">
              This is a studio concept, not a commissioned client case study.
            </p>
          </div>
        </div>

        <div className="portfolio-showcase" data-reveal>
          <div className="portfolio-toolbar">
            <div>
              <span className="section-kicker">Portfolio &amp; case study concepts</span>
              <p className="text-sm text-muted-foreground">
                Explore interactive architecture studies by discipline.
              </p>
            </div>
            <div className="portfolio-filters" role="tablist" aria-label="Filter projects by category">
              {portfolioCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`portfolio-filter-btn${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <article className="portfolio-card card-3d-surface" key={project.id}>
                <div className="portfolio-card-media">
                  <FallbackImage src={project.image} alt={project.imageAlt} loading="lazy" />
                  <span className="concept-stamp">{project.badge}</span>
                </div>
                <div className="portfolio-card-body">
                  <div className="portfolio-card-meta">
                    <span className="portfolio-card-category">{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="work-tags" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="portfolio-card-actions">
                    <Button
                      type="button"
                      size="sm"
                      className="button-primary"
                      onClick={() => setSelectedProject(project)}
                    >
                      <FileText aria-hidden="true" size={14} />
                      Case study
                    </Button>
                    {project.livePreviewUrl ? (
                      <Button asChild size="sm" variant="outline" className="button-secondary">
                        <a href={project.livePreviewUrl}>
                          Live preview <ExternalLink aria-hidden="true" size={14} />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject ? (
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-card text-card-foreground">
            <DialogHeader>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{selectedProject.category}</Badge>
                <Badge variant="outline">{selectedProject.badge}</Badge>
              </div>
              <DialogTitle className="font-display text-2xl font-medium">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription>{selectedProject.caseStudy.overview}</DialogDescription>
            </DialogHeader>

            <div className="mt-2 space-y-5">
              <div className="overflow-hidden rounded-md border border-border bg-muted">
                <FallbackImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-border bg-background/60 p-4">
                  <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                    The challenge
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.caseStudy.challenge}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-background/60 p-4">
                  <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                    The approach
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Key deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.caseStudy.deliverables.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Technology stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-4">
                <Button
                  type="button"
                  className="button-primary"
                  onClick={() => {
                    const category = selectedProject.category;
                    setSelectedProject(null);
                    onDiscussProject(category);
                  }}
                >
                  Start a similar project <ArrowRight aria-hidden="true" size={15} />
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
