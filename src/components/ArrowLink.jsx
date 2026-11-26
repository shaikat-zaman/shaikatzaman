import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

export default function ArrowLink({ href, children, external = true, className = '' }) {
  return (
    <a
      className={`arrow-link ${className}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span>{children}</span>
      <FaArrowUpRightFromSquare aria-hidden="true" />
    </a>
  );
}
