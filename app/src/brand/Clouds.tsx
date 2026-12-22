import { useId } from 'react';

/** Swirl clouds, drawn tone on tone behind the bout. */
export function Clouds() {
  const id = useId();
  return (
    <svg className="clouds" aria-hidden="true">
      <defs>
        <pattern id={id} width="300" height="190" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round">
            <path d="M14 152C44 150 66 126 62 92C58 54 10 50 8 82C8 106 36 106 34 86" />
            <path d="M62 104C94 62 158 68 160 112C160 146 112 148 114 118C116 102 136 104 134 118" />
            <path d="M160 120C182 152 232 156 284 148" />
            <path d="M172 44C200 12 252 18 252 54C250 82 212 80 216 56C218 46 230 46 230 56" />
            <path d="M252 56C264 66 276 64 288 56" />
            <path d="M104 26C122 14 142 14 158 24" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
