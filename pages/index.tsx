import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div>
      <Header />
      <main className={styles.main}>
        <h1>Welcome to My Portfolio</h1>
        <Image
          src="/profile.jpg"  // mettre ton image dans public/
          alt="Profile Picture"
          width={200}
          height={200}
        />
        <p>Hi! I am Lina, a web developer.</p>
      </main>
      <Footer />
    </div>
  );
}
