import { motion } from "motion/react";
import { useDossier } from "../../context/DossierContext";
import {
  ABOUT_COPY,
  ABOUT_METADATA,
  DOMAINS,
  DOMAIN_PILLARS,
  SOCIAL_LINKS,
  TECHNICAL_STACK_GROUPS,
} from "../../data/portfolioData";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutFolder() {
  const dossier = useDossier();
  const aboutCopy = dossier?.aboutCopy ?? ABOUT_COPY;
  const aboutMetadata = dossier?.aboutMetadata ?? ABOUT_METADATA;
  const domains = dossier?.domains ?? DOMAINS;
  const domainPillars = dossier?.domainPillars ?? DOMAIN_PILLARS;
  const socialLinks = dossier?.socials ?? SOCIAL_LINKS;
  const stackGroups = dossier?.stackGroups ?? TECHNICAL_STACK_GROUPS;

  return (
    <div className="folder-content about-content">
      <div className="section-heading">
        <span>{aboutCopy.sectionCode}</span>
        <h2>{aboutCopy.heading}</h2>
      </div>

      <div className="about-lead">
        <div>
          <p className="serif-lead">{aboutCopy.serifLead}</p>
          <p>{aboutCopy.thesis}</p>

          <dl>
            {aboutMetadata.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div>
              <dt>PROFILES</dt>
              <dd className="about-links">
                {socialLinks.map((link) => (
                  <ExternalLinkButton
                    key={link.label}
                    href={link.href}
                    showArrow
                  >
                    {link.label}
                  </ExternalLinkButton>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="focus-grid">
        {domains.map((domain, idx) => (
          <motion.article
            key={domain.no}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: EASE_EDITORIAL,
            }}
          >
            <span>DOMAIN {domain.no}</span>
            <h3>{domain.title}</h3>
            <p>{domain.copy}</p>
          </motion.article>
        ))}
      </div>

      <div className="pillar-grid">
        {domainPillars.map((pillar, idx) => (
          <motion.article
            key={pillar.no}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: EASE_EDITORIAL,
            }}
          >
            <span>PILLAR {pillar.no}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </motion.article>
        ))}
      </div>

      <p className="grid-label">{aboutCopy.stackHeading}</p>
      <div className="stack-groups">
        {stackGroups.map((group) => (
          <section key={group.no} className="stack-group">
            <h4>
              <span>{group.no}</span>
              {group.title}
            </h4>
            <div className="stack-tiles">
              {group.items.map((tile) => (
                <div key={tile.id} className="stack-tile">
                  <div className="stack-tile-logo">
                    {tile.src ? (
                      <img src={tile.src} alt={tile.name} loading="lazy" />
                    ) : (
                      <span className="stack-tile-fallback">
                        {tile.fallbackCode}
                      </span>
                    )}
                  </div>
                  <span className="stack-tile-label">{tile.name}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}