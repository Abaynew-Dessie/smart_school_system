import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import styles from "./VideoModal.module.css";

export const VideoModal = ({
  isOpen,
  onClose,
  videoPath = "/videos/School-Documentary.mp4",
}) => {
  const videoRef = useRef(null);

  // Close modal when pressing the 'Escape' key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Pause video automatically when modal closes
  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Local Video Player */}
        <div className={styles.videoWrapper}>
          <video
            ref={videoRef}
            src={videoPath}
            controls
            autoPlay
            preload="metadata"
            controlsList="nodownload"
            className={styles.videoElement}
          >
            Your browser does not support playing HTML5 video.
          </video>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
