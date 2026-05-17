import Link from 'next/link';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function CTAButton({ href, children, variant = 'primary' }: CTAButtonProps) {
  const base = 'inline-block px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200';
  const styles = {
    primary: `${base} bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/30`,
    secondary: `${base} border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white`,
  };
  return <Link href={href} className={styles[variant]}>{children}</Link>;
}
