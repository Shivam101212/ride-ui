import styles from "./Navabar.module.css";

function Navbar() {
  return (
    <div className={styles.Navbar}>
      <div className={styles.leftCont}>
        <span>Chalo Yaar</span>
      </div>
      <div className={styles.rightCont}>
        <span>Explore</span>
        <span>Trips</span>
        <span>Riders</span>
        <img src="/Button.png" alt="" />
      </div>
    </div>
  );
}

export default Navbar;
