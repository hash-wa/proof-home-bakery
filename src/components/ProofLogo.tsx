interface ProofLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  framed?: boolean
}

const SIZE_CLASSES: Record<NonNullable<ProofLogoProps['size']>, string> = {
  sm: 'h-10 w-10 rounded-lg',
  md: 'h-11 w-11 rounded-xl',
  lg: 'h-14 w-14 rounded-xl',
}

export function ProofLogo({ size = 'md', className = '', framed = true }: ProofLogoProps) {
  return (
    <img
      src="/images/proof-logo.png"
      alt="Proof Home Bakery official logo"
      className={`shrink-0 object-cover ${SIZE_CLASSES[size]} ${
        framed ? 'ring-1 ring-black/10 shadow-2xs' : ''
      } ${className}`}
    />
  )
}
