import { useMagneticButton } from '../../../hooks/useMagneticButton'
import styles from './MagneticButton.module.css'

export default function MagneticButton({ children, className = '', ...props }) {
  const ref = useMagneticButton(0.3)
  return (
    <button ref={ref} className={`${styles.btn} ${className}`} {...props}>
      {children}
    </button>
  )
}
