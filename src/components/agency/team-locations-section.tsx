import { MapPin } from "lucide-react";

import { serviceLocations, teamMembers } from "@/lib/agency-data";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
}

export function TeamSection() {
  return (
    <section className="section" id="team">
      <div className="section-inner">
        <div className="section-heading-row" data-reveal>
          <div>
            <span className="section-kicker">Meet our team</span>
            <h2 className="section-heading">
              The people behind <em>the craft.</em>
            </h2>
          </div>
          <p className="section-intro">
            Builders, designers and engineers focused on clear communication and dependable
            delivery.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <article
              className="team-card card-3d-surface"
              data-reveal
              data-reveal-delay={((index % 3) + 1) as 1 | 2 | 3}
              key={member.id}
            >
              <div className="team-avatar" aria-hidden="true">
                {getInitials(member.name)}
              </div>
              <div>
                <h3>{member.name}</h3>
                {member.subtitle ? <p className="team-role">{member.subtitle}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceLocationsSection() {
  return (
    <section className="section" id="locations">
      <div className="section-inner">
        <div className="section-heading-row" data-reveal>
          <div>
            <span className="section-kicker">Our service locations</span>
            <h2 className="section-heading">
              Serving teams across <em>Delhi NCR &amp; beyond.</em>
            </h2>
          </div>
          <p className="section-intro">
            Collaborating locally across the National Capital Region and remotely with clients
            worldwide.
          </p>
        </div>

        <div className="locations-grid" data-reveal>
          {serviceLocations.map((location) => (
            <article className="location-card" key={location.city}>
              <div className="location-pin">
                <MapPin aria-hidden="true" size={14} />
                <span>{location.region}</span>
              </div>
              <h3>{location.city}</h3>
              <p>{location.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
