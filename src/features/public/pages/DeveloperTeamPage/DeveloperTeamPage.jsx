import React from 'react';

// Central Mock Data
import { teamData } from '../../data/teamData';

// Modular Components
import { TeamHero } from '../../components/Team/TeamHero/TeamHero';
import { TeamMemberCard } from '../../components/Team/TeamMemberCard/TeamMemberCard';

import styles from './DeveloperTeamPage.module.css';

export const DeveloperTeamPage = () => {
  const { hero, section, members } = teamData;

  return (
    <div className={styles.page}>
      {/* Hero */}
      <TeamHero data={hero} />

      {/* Main Content */}
      <div className={styles.mainContainer}>
        <div className={styles.sectionHeading}>
          <span className={styles.sectionBadge}>{section.badge}</span>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          <p className={styles.sectionDesc}>{section.description}</p>
        </div>

        {/* Team Members */}
        <div className={styles.teamGrid}>
          {members.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeveloperTeamPage;
