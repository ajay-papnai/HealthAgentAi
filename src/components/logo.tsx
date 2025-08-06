import React from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-8 h-8", className)}>
      <svg
        className="absolute inset-0 w-full h-full text-accent"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: "rotate(15deg) translateX(2px) translateY(-2px)" }}
      >
        <path
          d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 9.27471 20.9097 6.80488 19.1413 4.96424"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="absolute inset-0 w-full h-full text-primary"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 7.5C9 5.567 10.567 4 12.5 4C14.152 4 15.584 5.14 15.913 6.669"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.043 12.532C8.947 12.038 9 11.517 9 11C9 9.34315 10.3431 8 12 8C13.6569 8 15 9.34315 15 11C15 11.517 14.947 12.038 14.852 12.532"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M17.5 12C17.5 14.2091 15.7091 16 13.5 16C12.5065 16 11.6212 15.5862 11 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 12C6.5 14.2091 8.29086 16 10.5 16C11.3787 16 12.1812 15.6514 12.8021 15.0933"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 18.5C16 19.8807 14.8807 21 13.5 21C12.1193 21 11 19.8807 11 18.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 18.5C8 19.8807 9.11929 21 10.5 21C11.8807 21 13 19.8807 13 18.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
