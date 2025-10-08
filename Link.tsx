import { ReactNode } from 'react';

interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  external?: boolean;
}

export const Link = ({ to, className = '', children, external = false }: LinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!external && to.startsWith('/')) {
      e.preventDefault();
      window.history.pushState({}, '', to);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo(0, 0);
    }
  };

  return (
    <a
      href={to}
      className={className}
      onClick={handleClick}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  );
};
