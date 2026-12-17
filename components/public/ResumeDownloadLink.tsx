export default function ResumeDownloadLink() {
  return (
    <a
      href="/Mayank-Hete-CV.pdf"
      download="Mayank-Hete-CV.pdf"
      aria-label="Download Mayank Hete&apos;s CV as a PDF"
      className="inline-flex items-center justify-between gap-4 border-4 border-ink bg-paper px-5 py-4 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-[6px_6px_0px_0px_#E52E2D] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-soviet hover:text-paper hover:shadow-none"
    >
      <span>DOWNLOAD CV</span>
      <span aria-hidden="true">PDF ↓</span>
    </a>
  )
}
