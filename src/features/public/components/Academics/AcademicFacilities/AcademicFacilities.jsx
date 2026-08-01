import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, FlaskConical, BookMarked, Cpu, Activity } from 'lucide-react';
import styles from './AcademicFacilities.module.css';

export const AcademicFacilities = ({ data }) => {
  if (!data) return null;

  const getFacilityIcon = (iconName) => {
    switch (iconName) {
      case 'Monitor': return <Monitor size={22} />;
      case 'FlaskConical': return <FlaskConical size={22} />;
      case 'BookMarked': return <BookMarked size={22} />;
      case 'Cpu': return <Cpu size={22} />;
      case 'Activity': return <Activity size={22} />;
      default: return <Monitor size={22} />;
    }
  };

  return (
    <section className={styles.section}>
      <h2>{data.title}</h2>
      <div className={styles.grid}>
        {data.items.map((facility) => {
          const card = (
            <>
              <div className={styles.iconWrapper}>{getFacilityIcon(facility.icon)}</div>
              <span>{facility.name}</span>
            </>
          );
          if (facility.slug) {
            return (
              <Link key={facility.id} to={`/academics/facilities/${facility.slug}`} className={styles.facilityCard}>
                {card}
              </Link>
            );
          }
          return (
            <div key={facility.id} className={styles.facilityCard}>
              {card}
            </div>
          );
        })}
      </div>
    </section>
  );
};
