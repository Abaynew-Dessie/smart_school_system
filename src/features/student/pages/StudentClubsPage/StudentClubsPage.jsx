import React, { useState } from 'react';
import { Users, Calendar, Clock, MapPin, Cpu, MessagesSquare, FlaskConical, Palette, Trophy, Music, Leaf, Brain } from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';
import { studentClubsData } from '../../data/studentClubsData';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './StudentClubsPage.module.css';

const clubIcons = {
  Cpu,
  MessagesSquare,
  FlaskConical,
  Palette,
  Trophy,
  Music,
  Leaf,
  Brain,
};

export const StudentClubsPage = () => {
  const [clubs, setClubs] = useState(studentClubsData.clubs);
  const joinedCount = clubs.filter((c) => c.joined).length;

  const toggleJoin = (id) => {
    setClubs((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              joined: !c.joined,
              members: c.joined ? c.members - 1 : c.members + 1,
            }
          : c,
      ),
    );
  };

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Clubs & Activities</h2>
            <p>Join clubs, meet new friends, and develop skills beyond the classroom.</p>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconBlue}`}><Users size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{clubs.length}</span>
                <span className={styles.statLabel}>Active Clubs</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconGreen}`}><Users size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{clubs.reduce((s, c) => s + c.members, 0)}</span>
                <span className={styles.statLabel}>Total Members</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconOrange}`}><Trophy size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{joinedCount}</span>
                <span className={styles.statLabel}>Clubs You Joined</span>
              </div>
            </div>
          </div>

          <div className={styles.clubGrid}>
            {clubs.map((club) => {
              const Icon = clubIcons[club.icon] || Users;
              return (
                <div key={club.id} className={styles.card}>
                  <div className={styles.cardTopRow}>
                    <div className={styles.clubIcon}><Icon size={24} /></div>
                    <span className={club.joined ? styles.joinedBadge : styles.memberBadge}>
                      {club.joined ? 'Joined' : `${club.members} Members`}
                    </span>
                  </div>
                  <h3 className={styles.clubName}>{club.name}</h3>
                  <p className={styles.clubDesc}>{club.description}</p>
                  <div className={styles.metaRow}>
                    <span className={styles.metaItem}><Calendar size={13} /> {club.meetingDay}</span>
                    <span className={styles.metaItem}><Clock size={13} /> {club.time}</span>
                    <span className={styles.metaItem}><MapPin size={13} /> {club.room}</span>
                  </div>
                  <button
                    className={club.joined ? styles.joinedBtn : styles.joinBtn}
                    onClick={() => toggleJoin(club.id)}
                  >
                    {club.joined ? 'Leave Club' : 'Join Club'}
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentClubsPage;
