import styles from"./styles/MainMenu.module.css"

export default function MainMenu() {

  return (
    <>
    <div className={`${styles.main_menu} text-preset-1`}>
        <img src="" alt="" className={styles.main_menu__logo}></img>
        <div className={styles.main_menu__buttons}>
            <button className={styles.button}><span>play vs player</span><img src="" alt=""></img></button>
            <button className={styles.button}>game rules</button>
        </div>
    </div>
    </>
  )
}
