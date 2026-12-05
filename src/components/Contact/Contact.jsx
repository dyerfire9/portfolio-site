import { useState } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdEmail, MdContentCopy } from "react-icons/md";
import "./style.css";

const email = "abdulmannancomp@gmail.com";

export default function Contact() {
    const [copyStatus, setCopyStatus] = useState("");

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            setCopyStatus("Email copied.");
        } catch {
            setCopyStatus("Could not copy email.");
        }
    }

    return (
        <footer className="contact" id="contact" aria-labelledby="contact-title">
            <h2 className="contact-title" id="contact-title">Contact</h2>
            <div className="contact-email-row">
                <a href={`mailto:${email}`}><MdEmail aria-hidden="true" /> {email}</a>
                <button className="button" type="button" onClick={copyEmail} aria-label="Copy email address">
                    <MdContentCopy aria-hidden="true" />
                </button>
                <span role="status">{copyStatus}</span>
            </div>
            <div className="contact-links">
                <a className="button" href="https://linkedin.com/in/abdulmannancomp/" target="_blank" rel="noreferrer"><BsLinkedin aria-hidden="true" /> LinkedIn</a>
                <a className="button" href="https://github.com/dyerfire9/" target="_blank" rel="noreferrer"><BsGithub aria-hidden="true" /> GitHub</a>
            </div>
        </footer>
    );
}
