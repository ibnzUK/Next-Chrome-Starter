import Link from 'next/link';
import styles from '../../styles/Pages.module.css';

export default function Index() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>NEXT-CHROME-STARTER</h1>
        <p className={styles.description}>
          This is an example of a Browser Extension built with NEXT.JS. Please
          refer to the GitHub repo for running instructions and documentation
        </p>
        <h1 className={styles.code}>Index Page ./components/Index/index.tsx</h1>
        <p>{"[ - This is Index page content - ]"}</p>
        <p>
          <Link href="/new">{"Go to New Page >"}</Link>
        </p>
      </main>
    </div>
  );
}
