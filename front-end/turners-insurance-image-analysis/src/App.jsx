import ImageUploader from "./components/ImageUploader"
import styles from "./App.module.css"


function App() {
  

  return (
    <>
      <div className={styles.contentContainer}>
        <h1 className={styles.header}>Turners Car Insurance</h1>
        <p className={styles.para1}>Check what kind of car you have!</p><br/>
        <ImageUploader/>
      </div>
      
    </>
  )
}

export default App
