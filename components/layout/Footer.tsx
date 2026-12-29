import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {personal.nameShort}</span>
        <span>Designed and built with care.</span>
      </div>
    </footer>
  );
}
