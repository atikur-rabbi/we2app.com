import { LinkedinIcon } from './BrandIcons'
import { company, team } from '../data/site'

export default function TeamGrid() {
  return (
    <div className="team-grid">
      {team.map((member) => (
        <article className="team-card" key={member.name} data-reveal>
          <span className="avatar avatar-lg" style={{ background: member.accent }}>
            {member.initials}
          </span>
          <h3>{member.name}</h3>
          <span className="team-role">{member.role} • {member.experience}</span>
          <p>{member.bio}</p>
          <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="link-arrow">
            <LinkedinIcon size={13} aria-hidden="true" /> LinkedIn
          </a>
        </article>
      ))}
    </div>
  )
}
