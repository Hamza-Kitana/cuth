import { Link } from "@tanstack/react-router";

type NavLinkProps = {
  href: string;
  label: string;
  isRoute?: boolean;
  className?: string;
  onClick?: () => void;
};

export function NavLink({ href, label, isRoute, className, onClick }: NavLinkProps) {
  if (isRoute) {
    return (
      <Link to={href} className={className} onClick={onClick}>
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
