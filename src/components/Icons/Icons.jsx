// Small shared icon set. All icons inherit color and size from the parent font.
function Icon({ viewBox, children, ...props }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="currentColor"
      className="icon-svg"
      {...props}
    >
      {children}
    </svg>
  );
}

function StrokeIcon({ children }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon-svg"
    >
      {children}
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <Icon viewBox="0 0 512 512">
      <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
    </Icon>
  );
}

export function ArrowRightIcon() {
  return (
    <StrokeIcon>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function ChevronLeftIcon() {
  return (
    <StrokeIcon>
      <path d="M15 6l-6 6 6 6" />
    </StrokeIcon>
  );
}

export function ChevronRightIcon() {
  return (
    <StrokeIcon>
      <path d="M9 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function ChevronDownIcon() {
  return (
    <StrokeIcon>
      <path d="M6 9l6 6 6-6" />
    </StrokeIcon>
  );
}

export function CheckIcon() {
  return (
    <StrokeIcon>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </StrokeIcon>
  );
}

export function MailIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </StrokeIcon>
  );
}

export function MapPinIcon() {
  return (
    <StrokeIcon>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </StrokeIcon>
  );
}

export function ClockIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </StrokeIcon>
  );
}

export function ExternalLinkIcon() {
  return (
    <StrokeIcon>
      <path d="M14 5h5v5M19 5l-8 8M11 7H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5" />
    </StrokeIcon>
  );
}

export function PauseIcon() {
  return (
    <StrokeIcon>
      <path d="M9 6v12M15 6v12" />
    </StrokeIcon>
  );
}

export function PlayIcon() {
  return (
    <StrokeIcon>
      <path d="M8 5.5v13l10-6.5z" />
    </StrokeIcon>
  );
}

export function MenuIcon() {
  return (
    <StrokeIcon>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </StrokeIcon>
  );
}

export function CloseIcon() {
  return (
    <StrokeIcon>
      <path d="M6 6l12 12M18 6L6 18" />
    </StrokeIcon>
  );
}

export function StarIcon() {
  return (
    <Icon viewBox="0 0 576 512">
      <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.400 7-28.800 18L195 150.300 51.400 171.500c-12 1.800-22 10.200-25.700 21.700s-.7 24.200 7.900 32.700L137.800 329 113.200 474.700c-2 12 3 24.200 12.900 31.300s23 8 33.800 2.300l128.300-68.500 128.300 68.500c10.800 5.700 23.900 4.900 33.800-2.300s14.900-19.300 12.900-31.300L438.500 329 542.700 225.900c8.600-8.500 11.700-21.200 7.900-32.700s-13.700-19.900-25.700-21.700L381.200 150.300 316.900 18z" />
    </Icon>
  );
}

export function FacebookIcon() {
  return (
    <Icon viewBox="0 0 320 512">
      <path d="M80 299.300V512H196V299.300h86.500l18-97.800H196V166.900c0-51.700 20.300-71.500 72.700-71.500c16.300 0 29.400 .4 37 1.200V7.900C291.400 4 256.400 0 236.200 0C129.300 0 80 50.500 80 159.400v42.100H14v97.800H80z" />
    </Icon>
  );
}

export function InstagramIcon() {
  return (
    <Icon viewBox="0 0 448 512">
      <path d="M224.100 141c-63.600 0-114.900 51.300-114.900 114.900s51.300 114.900 114.900 114.900S339 319.500 339 255.900 287.700 141 224.100 141zm0 189.600c-41.100 0-74.700-33.500-74.700-74.700s33.500-74.700 74.700-74.700 74.700 33.500 74.700 74.700-33.600 74.700-74.700 74.700zm146.400-194.300c0 14.900-12 26.800-26.800 26.800-14.900 0-26.800-12-26.800-26.800s12-26.800 26.800-26.800 26.800 12 26.800 26.800zm76.100 27.200c-1.700-35.900-9.900-67.700-36.200-93.900-26.200-26.200-58-34.400-93.900-36.200-37-2.100-147.900-2.100-184.900 0-35.800 1.700-67.600 9.900-93.900 36.100s-34.400 58-36.200 93.900c-2.100 37-2.100 147.900 0 184.900 1.700 35.900 9.900 67.700 36.200 93.900s58 34.400 93.900 36.200c37 2.100 147.900 2.100 184.900 0 35.900-1.700 67.700-9.900 93.900-36.200 26.200-26.200 34.400-58 36.200-93.900 2.100-37 2.100-147.800 0-184.800zM398.800 388c-7.800 19.600-22.900 34.700-42.600 42.600-29.500 11.700-99.500 9-132.100 9s-102.700 2.600-132.100-9c-19.600-7.800-34.700-22.900-42.600-42.600-11.700-29.500-9-99.500-9-132.100s-2.600-102.700 9-132.100c7.800-19.600 22.900-34.700 42.600-42.600 29.500-11.700 99.500-9 132.100-9s102.700-2.600 132.100 9c19.600 7.800 34.700 22.900 42.600 42.600 11.700 29.500 9 99.500 9 132.100s2.700 102.700-9 132.100z" />
    </Icon>
  );
}
