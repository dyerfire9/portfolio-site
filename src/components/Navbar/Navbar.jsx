import { useState } from "react";
import "./navbar.css";

const links = [
    ["#project", "Projects"],
    ["#timeline", "Experience"],
    ["#software", "Stack"],
    ["#education", "Education"],
    ["#contact", "Contact"]
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Main navigation">
                <a href="#top" className="site-brand" onClick={() => setOpen(false)}>
                    <span aria-hidden="true">&gt;_</span> Abdul Mannan
                </a>
                <button className="site-menu" type="button" aria-expanded={open}
                    aria-controls="site-links" onClick={() => setOpen(!open)}>
                    {open ? "Close" : "Menu"}
                </button>
                <ul id="site-links" className={open ? "site-links is-open" : "site-links"}>
                    {links.map(([href, label]) => (
                        <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
