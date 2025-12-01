import { RiTwitterFill } from "react-icons/ri";
import { ImYoutube } from "react-icons/im";
import { SiFacebook } from "react-icons/si";

function Footer() {
  return (
    <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
      <nav>
        <div className="grid grid-flow-col gap-4 text-2xl cursor-pointer">
          <a>
            <RiTwitterFill />
          </a>
          <a>
            <ImYoutube />
          </a>
          <a>
            <SiFacebook />
          </a>
        </div>
      </nav>
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by ACME
          Industries Ltd
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
