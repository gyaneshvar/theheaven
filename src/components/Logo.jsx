// logo.png has a checkerboard baked in: brightening and multiplying onto ivory hides it
export default function Logo({ alt }) {
  return (
    <span className="isolate w-11 h-11 shrink-0 rounded-full bg-ivory overflow-hidden p-0.5">
      <img
        src="/resources/logo.png"
        alt={alt}
        width={44} height={44}
        className="w-full h-full object-contain mix-blend-multiply brightness-115 contrast-125"
      />
    </span>
  )
}
