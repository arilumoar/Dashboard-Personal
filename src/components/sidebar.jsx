import styles from './sidebar.module.css'
import { Link } from "react-router-dom"
import { Menu } from 'lucide-react'

export const Sidebar = () => {
    return(
        <aside className={styles.sidebarcontainer}>
            <Menu size={30} color="#ffffff" />
            <ul className={styles.function}>
                <li>
                    <Link to="/add" className={styles.btn}>ADD</Link>
                </li>

                <li>
                    <Link to="/delete" className={styles.btn}>DELETE</Link>
                </li>

                <li>
                    <Link to="/modify" className={styles.btn}>MODIFY</Link>
                </li>

                <li>
                    <Link to="/total" className={styles.btn}>TOTAL</Link>
                </li>
            </ul>
    </aside>
    )
}