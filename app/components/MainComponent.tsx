import styles from "./MainComponent.module.css";

function MainComponent() {
  return (
    <div className={styles.main}>
      <div className={styles.rightRiders}>
        <div className={styles.rider1}>
          <span>Riders</span>
        </div>
        <div className={styles.rider2}>CHALOYAAR</div>
      </div>

      <div className={styles.chalo1}>
        CHALO YAAR RIDERS
      </div>
     <div className={styles.heading}>
      <span className={styles.white}>UNLEASH THE
        <br />
         <span className={styles.red}>EXPLORER</span> WITHIN</span>
     </div>
     <span className={styles.discription}>
      The open road is calling. Join a community
      <br />
of raw adventure seekers and conquer the
<br />
world's toughest terrains.
     </span>
     <div className={styles.findButton}>
      <span>FIND A CONVOY</span>
     </div>
    </div>
  );
}

export default MainComponent;
