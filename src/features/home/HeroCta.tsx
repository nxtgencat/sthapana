import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { button } from '@/ui/Button'
import { cn } from '@/lib/cn'

export function HeroCta() {
  return (
    <Link to="/shop" className={cn(button({ variant: 'primary', size: 'lg' }), 'group')}>
      <span>Enter the shop</span>
      <ArrowRight
        size={16}
        strokeWidth={1.8}
        className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
      />
    </Link>
  )
}
