import { useState } from "react";
import {
  ABOUT_COPY,
  ABOUT_METADATA,
  DOMAINS,
  DOMAIN_PILLARS,
  SOCIAL_LINKS,
  TECHNICAL_STACK_GROUPS,
} from "../../data/portfolioData";
import type { StackLogoTile } from "../../types/portfolio";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface EditorialCardProps {
  no: string;
  title: string;
  copy: string;
}

function EditorialCard({ no, title, copy }: EditorialCardProps) {
  return (
    <article>
      <span>{no}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

function StackTile({ item }: { item: StackLogoTile }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.src) && !imgFailed;

  return (
    <article className="stack-tile" title={item.name}>
      <div className="stack-tile-logo">
        {showImage ? (
          <img
            src={item.src}
            alt={`${item.name} logo`}
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="stack-tile-fallback" aria-hidden="true">
            {item.fallbackCode}
          </span>
        )}
      </div>
      <span className="stack-tile-label">{item.name}</span>
    </article>
  );
}

export function AboutFolder() {
  return (
    <div className="folder-content about-content">
      <div className="section-heading">
        <span>{ABOUT_COPY.sectionCode}</span>
        <h2>{ABOUT_COPY.heading}</h2>
      </div>
      <div className="about-lead">
        <div>
          <p className="serif-lead">{ABOUT_COPY.serifLead}</p>
          <p>{ABOUT_COPY.thesis}</p>
          <dl>
            {ABOUT_METADATA.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div>
              <dt>LINKS</dt>
              <dd className="about-links">
                {SOCIAL_LINKS.map((link) => (
                  <ExternalLinkButton
                    key={link.label}
                    href={link.href}
                    showArrow
                  >
                    {link.label === "Instagram" ? link.detail : link.label}
                  </ExternalLinkButton>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="focus-grid">
        {DOMAINS.map((domain) => (
          <EditorialCard
            key={domain.title}
            no={domain.no}
            title={domain.title}
            copy={domain.copy}
          />
        ))}
      </div>
      <div className="pillar-grid">
        {DOMAIN_PILLARS.map((pillar) => (
          <EditorialCard
            key={pillar.title}
            no={pillar.no}
            title={pillar.title}
            copy={pillar.copy}
          />
        ))}
      </div>
      <h3 className="grid-label">{ABOUT_COPY.stackHeading}</h3>
      <div className="stack-groups" aria-label="Technical stack logo catalog">
        {TECHNICAL_STACK_GROUPS.map((group) => (
          <section className="stack-group" key={group.no}>
            <h4>
              <span>{group.no}</span> {group.title}
            </h4>
            <div className="stack-tiles">
              {group.items.map((item) => (
                <StackTile key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
