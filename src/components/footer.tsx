import { footerLinks } from "../constants";

export default function Footer() {
  return (
    <footer>
      <div className="info">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis
          magni inventore
        </p>
        <img src="/logo.svg" alt="Apple logo" />
      </div>
      <hr />
      <div className="links">
        <p>Copyright © 2024 Apple Inc. All rights reserved.</p>
        <ul>
          {footerLinks.map(({ label, link }) => (
            <li key={label}>
              <a href={link}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
