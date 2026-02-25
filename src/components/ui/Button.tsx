interface ButtonProps {
  label: string;
  href?: string;
  disabled?: boolean;
  variant?: 'solid' | 'outline';
  colorScheme?: 'blue' | 'beige';
  size?: 'md' | 'sm';
}

export default function Button({
  label,
  href,
  disabled,
  variant = 'solid',
  colorScheme = 'blue',
  size = 'md',
}: ButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3 py-1.5 text-xs'
      : 'px-4 py-2 md:px-6 md:py-3 text-xs md:text-sm';

  const variantClass =
    variant === 'outline' && colorScheme === 'beige'
      ? 'bg-transparent border border-beige/50 text-beige/50 hover:border-beige hover:text-beige transition-colors duration-200'
      : 'bg-blue text-dark-brown';

  const base = `font-body font-bold uppercase rounded ${sizeClass} ${variantClass}`;

  if (!disabled && href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} cursor-pointer`}>
        {label}
      </a>
    );
  }

  return <span className={`${base} opacity-40 cursor-not-allowed`}>{label}</span>;
}
