import { Menu, X } from "lucide-react";
import { ReactNode, useState } from "react";
import { resumePath } from "../utils/assets";

const nav = ["about", "projects", "skills", "experience", "achievements", "contact"];

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" onClick={closeMenu}>ST</a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {nav.map((item) => <a key={item} href={`#${item}`}>{item}</a>)}
          </nav>
          <a className="nav-resume" href={resumePath} target="_blank" rel="noopener noreferrer">Resume</a>
          <button className="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className={open ? "mobile-menu open" : "mobile-menu"}>
          {nav.map((item) => <a key={item} href={`#${item}`} onClick={closeMenu}>{item}</a>)}
          <a href={resumePath} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Resume</a>
        </div>
      </header>
      <main>{children}</main>
    </>
  );
}
