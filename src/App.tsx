import { MotionConfig } from 'motion/react'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { ToastProvider } from '@/components/ui/Toast'
import { PortfolioPage } from '@/components/portfolio/PortfolioPage'

export default function App() {
  return (
    // reducedMotion="user" strips transform/layout animation for users with
    // prefers-reduced-motion while keeping opacity fades.
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <PortfolioPage />
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
