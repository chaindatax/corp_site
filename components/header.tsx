import Sticky from 'react-stickynode';
import styles from "@/styles/Home.module.css";
import Link from "next/link";

export default function Header() {
    return (
        <div>
            <Sticky enabled={true} top={0}>
                <header>
                    <div >
                        <a href="">ChainDataX Logo</a>
                        <ul>
                            <li>Expertise</li>
                            <li>Case Studies</li>
                            <li>Blog</li>
                            <li>About</li>
                            Contact
                        </ul>
                        <div>
                            <Link href="/contact">contact</Link>
                        </div>
                    </div>
                </header>
            </Sticky>
        </div>
    )
}