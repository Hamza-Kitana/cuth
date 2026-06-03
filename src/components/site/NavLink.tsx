import { Link, useRouterState } from "@tanstack/react-router";

type NavLinkProps = {
  href: string;
  label: string;
  isRoute?: boolean;
  className?: string;
  onClick?: () => void;
};

export function NavLink({ href, label, isRoute, className, onClick }: NavLinkProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  if (isRoute) {
    return (
      <Link to={href} className={className} onClick={onClick}>
        {label}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    const hash = href.slice(1);
    if (onHome) {
      return (
        <a href={href} className={className} onClick={onClick}>
          {label}
        </a>
      );
    }
    return (
      <Link to="/" hash={hash} className={className} onClick={onClick}>
        {label}
      </Link>
    );
  }

  return (
    <a href={href} className={className} onClick={onClick}>
      {label}
    </a>
  );
}
