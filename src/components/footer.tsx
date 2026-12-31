import Logo from "@/components/logo";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">
      <Logo colors={["#39b1a7", "#913fdf"]} />
      <p>
        Je m&apos;appelle Valentin (AKA Laegel), je suis développeur
        informatique et je développe (principalement du web) depuis 2010.
      </p>
      <ul>
        <li>
          <a href="https://github.com/Laegel">GitHub</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/valentin-chouaf/">LinkedIn</a>
        </li>
        <li>
          <a href="https://github.com/Laegel/blog">Le code de ce blog</a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
