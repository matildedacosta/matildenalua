interface ButtonProps {
  label: string;
  href?: string;
  disabled?: boolean;
}

export default function Button({ label, href, disabled }: ButtonProps) {
  const base =
    'font-body font-bold uppercase text-xs md:text-sm px-4 py-2 md:px-6 md:py-3 bg-blue text-dark-brown rounded';

  if (!disabled && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} cursor-pointer`}
      >
        {label}
      </a>
    );
  }

  return (
    <span className={`${base} opacity-40 cursor-not-allowed`}>
      {label}
    </span>
  );
}
