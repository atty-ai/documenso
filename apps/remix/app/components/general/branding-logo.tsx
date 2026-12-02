import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

// Southern Spark wordmark (bolt icon + name), replacing the Documenso wordmark in this fork.
export const BrandingLogo = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 64" {...props}>
      <rect width="64" height="64" rx="14" fill="#0d0d0d" />
      <path d="M36 8 12 38h16l-2 18 26-32H36l0-16Z" fill="#f5e021" />
      <text
        x="78"
        y="43"
        fontFamily="Helvetica, Arial, sans-serif"
        fontSize="30"
        fontWeight="700"
        fill="currentColor"
        textLength="250"
        lengthAdjust="spacingAndGlyphs"
      >
        Southern Spark
      </text>
    </svg>
  );
};
