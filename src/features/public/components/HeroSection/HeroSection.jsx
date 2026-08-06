import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { landingData } from "../../data/landingData";
import VideoModal from "../video/VideoModal"; // Adjust import path if needed based on relative location
import styles from "./HeroSection.module.css";

export const HeroSection = () => {
  const { hero } = landingData;
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.subTitle}>{hero.subtitle}</span>
        <h2 className={styles.title}>{hero.title}</h2>
        <p className={styles.description}>{hero.description}</p>
        <div className={styles.actions}>
          <Link to="/about" className={styles.discoverBtn}>
            {hero.discoverBtnText} <ArrowRight size={16} />
          </Link>

          {/* Click event attached to trigger video modal */}
          <button
            className={styles.videoBtn}
            onClick={() => setIsVideoOpen(true)}
          >
            <Play size={16} /> {hero.videoBtnText}
          </button>
        </div>
      </div>

      {/* Video Modal Lightbox */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoPath="/videos/School-Documentary.mp4"
      />
    </section>
  );
};

export default HeroSection;
