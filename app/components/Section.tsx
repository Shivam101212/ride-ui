import styles from "./Section.module.css";
import { RiSparkling2Line } from "react-icons/ri";
import { MdFamilyRestroom } from "react-icons/md";
import { FiHeart } from "react-icons/fi";
import { PiStudentBold } from "react-icons/pi";
import { PiSuitcaseSimple } from "react-icons/pi";
import { RiTeamLine } from "react-icons/ri";

function Section() {
  return (
    <div className={styles.section}>
      <div className={styles.content}>
        <span>
          Can’t Find What You
          <br /> Are Looking For ?
        </span>
        <div>Start Planning </div>
      </div>
      <div className={styles.grid}>
        <div className={styles.boxes}>
          <div className={styles.first}>
            <RiTeamLine />
          </div>
          <span>Strangers Trip</span>
        </div>
        <div className={styles.boxes}>
          <div className={styles.second}>
            <RiSparkling2Line />
          </div>
          <span>Personalized</span>
        </div>
        <div className={styles.boxes}>
          <div className={styles.third}>
            <MdFamilyRestroom />
          </div>
          <span>Family</span>
        </div>
        <div className={styles.boxes}>
          <div className={styles.fourth}>
            <FiHeart />
          </div>
          <span>Couple</span>
        </div>
        <div className={styles.boxes}>
          <div className={styles.fifth}>
            <PiStudentBold />
          </div>
          <span>Student</span>
        </div>
        <div className={styles.boxes}>
          <div className={styles.sixth}>
            <PiSuitcaseSimple />
          </div>
          <span>Office</span>
        </div>
      </div>
    </div>
  );
}

export default Section;
