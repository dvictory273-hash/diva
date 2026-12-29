import "./footer.css";
import img from "../assets/vickylogo2.jpeg";
import { SiFacebook } from "react-icons/si";
import { RiTwitterXFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-holder">
      <section className="footer-text-holder">
        <section className="first">
          <img src={img} alt="" />
          <p>
            your one stop shop for trendy fashion,
            <br /> beauty and lifestyle product
          </p>
          <article className="whole">
            <div className="whole-holder">
              <SiFacebook />
            </div>
            <div className="whole-holder">
              <RiTwitterXFill />
            </div>
            <div className="whole-holder">
              <FaYoutube />
            </div>
          </article>
        </section>
        <section className="second">
          <ul>
            <p>QUICK LINKS</p>
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
            <li>FAQs</li>
          </ul>
          <ul>
            <p>CUSTOMER CARE</p>
            <li>Track Order</li>
            <li>Shipping Info</li>
            <li>Return Policy</li>
            <li>Size Guide</li>
            <li>Help Center</li>
          </ul>
        </section>
        <section className="third">
          <h2>Join Our Newsletter</h2>
          <p>Get the latest trends,offers and more</p>
          <div className="third-holder">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </section>
      </section>
    </footer>
  );
};

export default Footer;
