import styles from '@/styles/Home.module.css'
import Link from "next/link";


export default function Navbar() {
    return(
        <div className={styles.navbar}>
            <a><p>Expertise</p></a>
            <a><p>Case Studies</p></a>
            <a><p>Blog</p></a>
            <a><p>About</p></a>
            <div className={styles.cta}>
                <Link href="/contact">contact</Link>
            </div>
        </div>
    )
}