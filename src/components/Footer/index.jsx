import Button from "../Button";
import Style from "./footer.module.scss";
const Footer = () => {
  const navLinks = [
    { name: "Use case", href: "#home" },
    { name: "Ecosystem", href: "#features" },
    { name: "Features", href: "#about" },
    { name: "Services", href: "#contact" },
  ];
  return (
    <>
      <header className={Style.footer}>
        <nav className={Style.nav}>
          <div className={Style.logo}>
            <span>BEINEX</span>
          </div>
          <div className={Style.navLinks}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className={Style.contactus}>
            <Button text={'Contact Us'}/>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Footer;
