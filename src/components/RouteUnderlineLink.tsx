import { type AnchorHTMLAttributes } from 'react';

interface RouteUnderlineLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

export function RouteUnderlineLink({
  children,
  className = '',
  ...rest
}: RouteUnderlineLinkProps) {
  return (
    <a className={`route-link whitespace-nowrap shrink-0 ${className}`} {...rest}>
      {children}
    </a>
  );
}
