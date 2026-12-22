/* Original characters, drawn as festival lantern figures: a thick sumi contour, flat dye, wax-resist dots. */
import { useId } from 'react';

function Wax({ id }: { id: string }) {
  return (
    <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
      <circle cx="6" cy="6" r="3" fill="var(--paper)" />
      <circle cx="17" cy="17" r="2" fill="var(--paper)" />
    </pattern>
  );
}

const line = { stroke: 'var(--sumi)', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** East, YES. Faces right. */
export function Hare({ className = '' }: { className?: string }) {
  const wax = useId();
  return (
    <svg className={`cast hare ${className}`} viewBox="0 0 420 460" aria-hidden="true">
      <defs>
        <Wax id={wax} />
        <radialGradient id={`${wax}w`} gradientUnits="userSpaceOnUse" cx="196" cy="256" r="90">
          <stop offset="0" stopColor="var(--momo)" stopOpacity="0.75" />
          <stop offset="1" stopColor="var(--momo)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g {...line} strokeWidth="11" fill="var(--paper)">
        <path d="M206 128C196 74 176 26 134 4C112 46 124 104 166 152Z" />
        <path d="M156 266C92 284 40 340 14 470H360C356 392 330 326 276 280Z" />
        <path d="M174 152C132 104 78 62 18 58C22 106 72 156 146 184Z" />
        <path d="M150 168C178 118 252 104 300 134C340 158 372 190 376 220C378 244 356 254 330 258C314 286 286 300 250 300C190 302 146 278 136 232C132 206 138 184 150 168Z" />
      </g>
      <circle cx="206" cy="236" r="62" fill={`url(#${wax}w)`} />
      <path d="M186 128C178 84 164 52 142 34C136 66 148 102 172 136Z" fill="var(--momo)" />
      <path d="M154 160C118 122 82 94 44 82C58 114 96 146 142 168Z" fill="var(--momo)" />
      <path d="M20 470C30 410 58 356 96 326C140 372 220 400 348 404C356 430 358 450 358 470Z" fill="var(--cloth)" {...line} strokeWidth="9" />
      <path d="M20 470C30 410 58 356 96 326C140 372 220 400 348 404C356 430 358 450 358 470Z" fill={`url(#${wax})`} opacity="0.8" />
      <path d="M84 338C134 388 220 416 352 420" fill="none" stroke="var(--momo)" strokeWidth="22" />
      <path d="M84 338C134 388 220 416 352 420" fill="none" stroke="var(--paper)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
      <path
        d="M226 372C262 336 304 326 338 328C330 306 344 288 362 292C368 276 392 276 396 294C414 294 420 314 410 326C422 344 410 366 390 368C356 392 304 410 262 414C226 416 204 392 226 372Z"
        fill="var(--paper)" {...line} strokeWidth="11"
      />
      <path d="M362 294C358 306 362 314 368 318M396 296C388 304 386 312 390 320" fill="none" {...line} strokeWidth="6" />
      <path d="M206 160C238 130 288 134 322 168C290 154 254 158 226 184Z" fill="var(--sumi)" />
      <path d="M232 190C250 168 288 166 308 188C292 208 254 212 232 190Z" fill="#fff" {...line} strokeWidth="7" />
      <circle cx="282" cy="188" r="10" fill="var(--sumi)" />
      <path d="M222 192C196 192 176 204 160 226C184 214 206 210 236 210Z" fill="var(--shu)" />
      <path d="M244 220C226 234 212 252 208 276C224 256 240 244 266 232Z" fill="var(--shu)" />
      <path d="M354 200C368 198 380 206 379 218C368 222 356 214 354 200Z" fill="var(--momo)" {...line} strokeWidth="6" />
      <path d="M366 222C356 236 338 244 318 240C308 238 302 230 304 222" fill="none" {...line} strokeWidth="7" />
      <path d="M334 243L352 239L350 262L336 262Z" fill="#fff" {...line} strokeWidth="5" />
      <path d="M322 212L286 206M320 222L288 226" fill="none" {...line} strokeWidth="4" />
      <path d="M166 250C172 274 196 282 208 270C216 258 200 250 196 260" fill="none" {...line} strokeWidth="6" />
    </svg>
  );
}

/** West, NO. Faces left. */
export function Frog({ className = '' }: { className?: string }) {
  const wax = useId();
  return (
    <svg className={`cast frog ${className}`} viewBox="0 0 420 460" aria-hidden="true">
      <defs>
        <Wax id={wax} />
        <linearGradient id={`${wax}w`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0.4" stopColor="var(--frog)" />
          <stop offset="1" stopColor="var(--frog-back)" />
        </linearGradient>
      </defs>
      <path
        d="M30 228C36 188 84 156 142 152C146 108 182 82 220 86C260 90 284 122 280 160C338 190 386 256 402 340C410 390 412 430 410 470H84C82 416 92 372 116 336C66 326 26 280 30 228Z"
        fill={`url(#${wax}w)`} {...line} strokeWidth="11"
      />
      <path d="M284 176C340 210 380 280 394 352C360 330 318 270 284 176Z" fill={`url(#${wax})`} />
      <path d="M44 252C92 288 176 296 246 262C240 310 200 336 140 338C92 334 54 304 44 252Z" fill="var(--paper)" {...line} strokeWidth="8" />
      <path d="M32 234C70 272 170 288 262 242C274 234 276 220 266 214" fill="none" {...line} strokeWidth="11" />
      <path d="M116 338C190 346 260 330 300 296C340 350 352 410 352 470H86C84 416 94 374 116 338Z" fill="var(--paper)" {...line} strokeWidth="8" />
      <path d="M84 432C160 440 300 424 406 372L410 470H84Z" fill="var(--cloth)" {...line} strokeWidth="9" />
      <path d="M96 450C190 452 310 438 402 398" fill="none" stroke="var(--momo)" strokeWidth="8" strokeDasharray="2 20" strokeLinecap="round" />
      <path
        d="M250 366C214 340 160 330 112 336C96 318 72 318 66 334C48 326 30 338 34 354C14 356 8 376 22 386C12 402 26 418 44 412C58 422 76 416 82 402C140 408 192 418 238 420C276 420 284 388 250 366Z"
        fill="var(--frog)" {...line} strokeWidth="11"
      />
      <path d="M66 336C68 348 76 354 84 356M36 356C46 366 60 370 72 370M24 386C40 390 56 388 70 384" fill="none" {...line} strokeWidth="6" />
      <circle cx="206" cy="150" r="42" fill="#fff" {...line} strokeWidth="9" />
      <path d="M172 150C182 138 206 136 216 150C206 164 182 162 172 150Z" fill="var(--sumi)" />
      <path d="M126 142C150 92 214 72 272 112C230 102 184 112 158 148Z" fill="var(--sumi)" />
      <path d="M252 178C282 188 306 210 318 240C296 220 270 208 240 202Z" fill="var(--ai)" />
      <path d="M150 196C128 204 108 220 100 242C120 230 146 224 180 214Z" fill="var(--ai)" />
      <path d="M74 200C80 192 90 192 94 198" fill="none" {...line} strokeWidth="8" />
    </svg>
  );
}

/** The trickster. Appears only when a bout is called off, and hands both stakes back. */
export function Tanuki({ className = '' }: { className?: string }) {
  const wax = useId();
  const coin = 'M0 -30A30 30 0 1 0 0 30A30 30 0 1 0 0 -30ZM-9 -9H9V9H-9Z';
  return (
    <svg className={`cast tanuki ${className}`} viewBox="0 0 520 460" aria-hidden="true">
      <defs>
        <Wax id={wax} />
      </defs>
      <g {...line} strokeWidth="11">
        <path d="M150 262C106 300 96 380 104 470H416C424 380 414 300 370 262Z" fill="var(--fuji)" />
        <path d="M260 268C330 268 362 330 356 400H164C158 330 190 268 260 268Z" fill="var(--paper)" />
        <path d="M100 392C190 420 330 420 420 392L418 470H102Z" fill="var(--cloth)" />
      </g>
      <path d="M100 392C190 420 330 420 420 392L418 470H102Z" fill={`url(#${wax})`} opacity="0.8" />
      <path d="M100 392C190 420 330 420 420 392" fill="none" stroke="var(--sumi)" strokeWidth="26" strokeLinecap="round" />
      <path d="M100 392C190 420 330 420 420 392" fill="none" stroke="var(--momo)" strokeWidth="14" strokeLinecap="round" />
      <path d="M236 320C240 344 262 350 270 336C276 324 262 318 258 328" fill="none" {...line} strokeWidth="6" />
      {[1, -1].map((side) => (
        <g key={side} transform={side === 1 ? undefined : 'translate(520 0) scale(-1 1)'} {...line} strokeWidth="11">
          <path d="M160 268C128 262 112 292 92 296C78 280 48 278 38 294C22 292 14 310 24 322C18 342 40 356 58 350C104 360 150 350 178 322Z" fill="var(--fuji)" />
          <path d="M40 296C44 306 50 310 58 312M24 322C34 326 44 328 54 326" fill="none" strokeWidth="6" />
          <path d={coin} transform="translate(58 246)" fill="var(--paper)" fillRule="evenodd" strokeWidth="9" />
        </g>
      ))}
      <g transform="translate(100 4)">
        <g {...line} strokeWidth="11">
          <path d="M66 112C40 84 40 50 58 38C84 40 104 58 112 82Z" fill="var(--murasaki)" />
          <path d="M254 112C280 84 280 50 262 38C236 40 216 58 208 82Z" fill="var(--murasaki)" />
          <path d="M160 66C222 66 262 100 272 150C304 172 300 206 268 210C246 256 206 276 160 276C114 276 74 256 52 210C20 206 16 172 48 150C58 100 98 66 160 66Z" fill="var(--fuji)" />
          <path d="M150 150C120 128 74 136 56 176C66 214 112 222 146 196ZM170 150C200 128 246 136 264 176C254 214 208 222 174 196Z" fill="var(--sumi)" />
          <path d="M160 160C196 164 218 190 214 220C206 250 184 262 160 262C136 262 114 250 106 220C102 190 124 164 160 160Z" fill="var(--paper)" />
        </g>
        <path d="M84 176C94 160 122 160 130 176C120 190 94 190 84 176ZM190 176C198 160 226 160 236 176C226 190 200 190 190 176Z" fill="#fff" />
        <circle cx="112" cy="175" r="8" fill="var(--sumi)" />
        <circle cx="208" cy="175" r="8" fill="var(--sumi)" />
        <path d="M92 122C106 104 126 102 142 114C124 114 108 120 98 134ZM228 122C214 104 194 102 178 114C196 114 212 120 222 134Z" fill="var(--shu)" />
        <path d="M62 214C76 220 88 222 98 220C96 234 90 242 82 246C76 236 68 226 62 214ZM258 214C244 220 232 222 222 220C224 234 230 242 238 246C244 236 252 226 258 214Z" fill="var(--shu)" />
        <path d="M144 184C150 176 170 176 176 184C174 198 166 204 160 204C154 204 146 198 144 184Z" fill="var(--sumi)" />
        <path d="M160 204V214M126 216C136 236 152 226 160 214C168 226 190 238 200 208" fill="none" {...line} strokeWidth="7" />
        <path d="M158 72C120 56 116 22 150 4C196 12 204 48 164 72Z" fill="var(--wakaba)" {...line} strokeWidth="8" />
        <path d="M160 72C160 50 156 34 150 18M158 48L140 40M160 42L176 34" fill="none" {...line} strokeWidth="5" />
      </g>
    </svg>
  );
}
