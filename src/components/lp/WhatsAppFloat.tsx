"use client";

import { motion } from "framer-motion";

export function WhatsAppFloat({ href }: { href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] shadow-[0_8px_24px_rgba(0,0,0,0.28)] md:bottom-7 md:right-7"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-white"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M16.04 4.5c-6.35 0-11.5 5.15-11.5 11.5 0 2.03.53 4.01 1.54 5.76L4.5 27.5l5.9-1.55a11.44 11.44 0 0 0 5.63 1.48h.01c6.34 0 11.5-5.15 11.5-11.5S22.38 4.5 16.04 4.5Zm0 21.02h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.5.92.93-3.41-.23-.35a9.47 9.47 0 0 1-1.46-5.05c0-5.26 4.28-9.54 9.55-9.54a9.5 9.5 0 0 1 9.53 9.55c0 5.26-4.28 9.54-9.53 9.54h-.01Zm5.24-7.14c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.3-1.42-.85-.76-1.43-1.7-1.6-1.98-.17-.29-.02-.44.13-.59.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.77 1.17 2.96c.14.19 2.01 3.07 4.88 4.31.68.29 1.21.47 1.63.6.68.22 1.3.19 1.79.11.55-.08 1.7-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33Z" />
      </svg>
    </motion.a>
  );
}
