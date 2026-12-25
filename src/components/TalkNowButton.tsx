"use client";

import { useState, type ReactNode } from "react";
import ProjectModal, { talkNowIntent } from "./LazyProjectModal";

/** Button that opens the site's Talk Now popup, for use inside Server Components. */
export default function TalkNowButton({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} {...talkNowIntent}>{children}</button>
      <ProjectModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
