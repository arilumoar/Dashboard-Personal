import styles from './header.module.css'
import { Star } from 'lucide-react'

export const Header = () => {
    return (
        <div className={styles.header}>
            <Star size={60} color="#ffffff" />
            <p>TODO APP</p>
            <Star size={60} color="#ffffff" />
        </div>
    )
}