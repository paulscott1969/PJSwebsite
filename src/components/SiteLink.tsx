import React from 'react';
import { Link } from 'react-router-dom';
import { isAppRoute } from '@/lib/routes';

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string; key?: React.Key };

// In-app link for React pages, normal link for the static HTML pages.
export default function SiteLink({ to, ...rest }: Props) {
  return isAppRoute(to) ? <Link to={to} {...rest} /> : <a href={to} {...rest} />;
}
