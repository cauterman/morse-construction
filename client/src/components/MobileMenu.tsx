import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

type MenuLink = { label: string; href: string };

export default function MobileMenu({ links, className }: { links: MenuLink[]; className: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const itemClass = "block px-6 py-3 text-base font-medium text-[#2C2C2A] hover:bg-[#1C3F24]/5 hover:text-[#1C3F24]";

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="p-2 -mr-2 text-[#2C2C2A] hover:text-[#1C3F24]"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-[#2C2C2A]/10 bg-[#FBFBFA] py-2 shadow-lg"
        >
          {links.map(({ label, href }) =>
            href.includes("#") ? (
              <a key={href} href={href} onClick={close} className={itemClass}>{label}</a>
            ) : (
              <Link key={href} href={href} onClick={close} className={itemClass}>{label}</Link>
            ),
          )}
        </nav>
      )}
    </div>
  );
}
