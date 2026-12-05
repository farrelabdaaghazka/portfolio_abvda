import { useDossier } from "../../context/DossierContext";
import { EXPERIENCE_ROLES } from "../../data/portfolioData";
import type { ExperienceItem } from "../../types/portfolio";

interface ExperienceCardProps {
  item: ExperienceItem;
}

function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article>
      <span className="role-no">{item.no}</span>
      <div>
        <span>
          {item.year}, {item.org}
        </span>
        <h3>{item.role}</h3>
        <p>{item.description}</p>
      </div>
      <strong>{item.tags}</strong>
    </article>
  );
}

export function ExperienceFolder() {
  const dossier = useDossier();
  const experiences = dossier?.experiences ?? EXPERIENCE_ROLES;

  return (
    <div className="folder-content experience-content">
      <div className="section-heading">
        <span>03 FIELD NOTES</span>
        <h2>Experience</h2>
        <p>Work where data quality meets real operations.</p>
      </div>
      <div className="experience-list">
        {experiences.map((item) => (
          <ExperienceCard key={`${item.org}-${item.no}`} item={item} />
        ))}
      </div>
    </div>
  );
}