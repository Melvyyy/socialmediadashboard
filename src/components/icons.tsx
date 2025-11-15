import type { SVGProps } from "react";
import { Twitter } from "lucide-react";

export function ApexLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 19.5l4-15h8l4 15" />
      <path d="M7 13h10" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
      >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.43-2.98-1.5-1.9-2.32-4.64-2.1-7.13.21-2.33 1.33-4.39 3.01-5.9 1.74-1.56 3.9-2.52 6.19-2.52.04 1.56.02 3.12.01 4.67-.13 1.4-1.22 2.6-2.65 2.77-1.4.17-2.8-.39-3.79-1.49-.69-.76-1.07-1.78-1.09-2.85-.02-1.09.34-2.16 1.05-2.98.74-.83 1.83-1.34 2.96-1.34.02 1.61.01 3.23.01 4.84z" />
      </svg>
    );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
    return <Twitter {...props} />;
}
