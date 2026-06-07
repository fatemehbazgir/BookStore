import pageNotFound from "../assets/page-not-found.webp"
import styles from "./404.module.css"



function PageNotFound() {
  return (
    <div className={styles.container} >
      <p>صفحه ای که دنبال آن بودید پیدا نشد!</p>
      <img src={pageNotFound} />
    </div>
  )
}

export default PageNotFound