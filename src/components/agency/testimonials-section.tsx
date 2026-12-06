import { MessageSquareQuote } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { editableTestimonials } from "@/lib/agency-data";

export function TestimonialsSection() {
  return (
    <section className="section" id="testimonials">
      <div className="section-inner">
        <div className="section-heading-row" data-reveal>
          <div>
            <span className="section-kicker">Client perspectives</span>
            <h2 className="section-heading">
              Real voices, <em>when they’re ready.</em>
            </h2>
          </div>
        </div>

        <div className="testimonial-empty" data-reveal>
          <blockquote>
            “The best proof is work our clients are happy to put their name beside.”
          </blockquote>
          <p>
            Customer testimonials have not been added yet. We will only publish feedback shared and
            approved by real clients.
          </p>
        </div>

        <div className="testimonial-carousel-wrap" data-reveal>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            aria-label="Editable testimonial slots"
          >
            <CarouselContent>
              {editableTestimonials.map((item) => (
                <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                  <article className="testimonial-card card-3d-surface">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <MessageSquareQuote
                          aria-hidden="true"
                          size={18}
                          className="text-primary"
                        />
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <blockquote>“{item.quote}”</blockquote>
                    </div>
                    <div className="testimonial-card-footer">
                      <div>
                        <div className="testimonial-author">{item.authorLabel}</div>
                        <div className="testimonial-context">{item.contextLabel}</div>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-3 border-border bg-card text-foreground hover:bg-accent sm:-left-4" />
            <CarouselNext className="-right-3 border-border bg-card text-foreground hover:bg-accent sm:-right-4" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
