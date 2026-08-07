import React from 'react';
import { Server, MonitorSmartphone, GitBranch, Contact, Mail } from 'lucide-react';
import styles from './TeamMemberCard.module.css';

const typeMeta = {
  backend: {
    icon: <Server size={13} />,
    label: 'Backend',
    className: styles.backend,
  },
  frontend: {
    icon: <MonitorSmartphone size={13} />,
    label: 'Frontend',
    className: styles.frontend,
  },
};

const socialMeta = {
  github: { icon: <GitBranch size={16} />, title: 'GitHub' },
  linkedin: { icon: <Contact size={16} />, title: 'LinkedIn' },
  mail: { icon: <Mail size={16} />, title: 'Email' },
};

const getInitials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const TeamMemberCard = ({ member }) => {
  const type = typeMeta[member.type] || typeMeta.frontend;

  return (
    <article className={styles.card}>
      <div className={styles.topAccent} />

      <div className={styles.body}>
        <div className={styles.avatarWrap}>
          <div className={styles.avatarRing}>
            {member.avatar ? (
              <img src={member.avatar} alt={member.name} className={styles.avatar} />
            ) : (
              <span className={styles.avatarInitials}>{getInitials(member.name)}</span>
            )}
          </div>
        </div>

        <span className={`${styles.typeBadge} ${type.className}`}>
          {type.icon} {type.label}
        </span>

        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.role}>{member.role}</p>
        <p className={styles.bio}>{member.bio}</p>
      </div>

      <div className={styles.footer}>
        {Object.entries(member.socials)
          .filter(([, url]) => url)
          .map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
              aria-label={socialMeta[key]?.title}
              title={socialMeta[key]?.title}
            >
              {socialMeta[key]?.icon}
            </a>
          ))}
      </div>
    </article>
  );
};

export default TeamMemberCard;
