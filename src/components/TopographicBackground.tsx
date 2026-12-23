export function TopographicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.42]"
    >
      <svg
        className="h-full w-full"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="topo-contours"
            width="640"
            height="640"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#C5CEDA" strokeWidth="1" strokeLinecap="round">
              {/* Top-left elevation loop */}
              <path d="M-40 120 C 60 60, 180 90, 230 170 C 280 250, 210 340, 120 330 C 30 320, -20 220, -40 120 Z" />
              <path d="M10 140 C 80 100, 160 120, 195 175 C 230 230, 175 295, 115 288 C 55 280, 15 210, 10 140 Z" />
              <path d="M55 162 C 100 138, 145 152, 162 184 C 180 218, 148 252, 110 248 C 72 244, 48 202, 55 162 Z" />

              {/* Bottom-right ridge loop */}
              <path d="M360 440 C 440 360, 580 350, 660 420 C 710 465, 690 570, 595 605 C 500 640, 390 615, 350 555 C 318 508, 325 475, 360 440 Z" />
              <path d="M405 462 C 460 405, 560 398, 618 450 C 655 484, 636 552, 570 576 C 504 600, 425 582, 395 540 C 374 510, 380 488, 405 462 Z" />
              <path d="M450 484 C 488 446, 548 444, 580 478 C 602 502, 590 538, 548 552 C 504 566, 460 556, 444 530 C 432 512, 434 500, 450 484 Z" />

              {/* Sweeping mid-page contour lines */}
              <path d="M-20 460 C 120 410, 220 490, 310 380 C 400 270, 500 310, 660 220" />
              <path d="M-20 510 C 140 460, 250 545, 350 425 C 450 305, 520 350, 660 270" />
              <path d="M220 -20 C 260 110, 380 120, 450 200 C 520 280, 600 180, 660 140" />
              <path d="M280 -20 C 315 80, 410 92, 470 155 C 530 218, 605 140, 660 95" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#topo-contours)" />
      </svg>
    </div>
  );
}
