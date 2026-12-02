import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

// Southern Spark icon (yellow bolt), replacing the Documenso mark in this fork.
export const BrandingLogoIcon = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" {...props}>
      <rect width="64" height="64" rx="14" fill="#0d0d0d" />
      <path d="M36 8 12 38h16l-2 18 26-32H36l0-16Z" fill="#f5e021" />
    </svg>
  );
};
