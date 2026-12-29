import { useState, useEffect } from "react";
import "./hero.css";
import photo1 from "../assets/hero.jpg";
import photo2 from "../assets/3bags.jpg";
import photo3 from "../assets/3d.jpg";
import photo4 from "../assets/shoe.jpg";
import photo5 from "../assets/pdress.jpg";
import photo6 from "../assets/pcup.jpg";
import photo7 from "../assets/jeans.jpg";
import photo8 from "../assets/lip.jpg";
import photo9 from "../assets/top.jpg";
import photo10 from "../assets/jewel.jpg";
import photo11 from "../assets/bra.jpg";
import photo12 from "../assets/fan.jpg";
import photo13 from "../assets/womanbag.jpg";
import { LayoutGridCircles } from "lucide-react";

const Hero = () => {
  const [number, setNumber] = useState(0);
  const [img, setImg] = useState([photo1, photo2, photo3, photo13]);

  const add = () => {
    setNumber(number + 1);
  };

  const sub = () => {
    if (number > 1) {
      setNumber(number - 1);
    } else {
      setNumber(0);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setNumber((prev) => (prev + 1) % img.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-top">
      <div className="img-holder">
        {/* <button onClick={sub}>pv</button> */}

        <img src={img[number % img.length]} alt="" />
        {/* <button onClick={add}>ne</button> */}
      </div>
      <div className="categories">
        <img src={photo4} alt="" />
        <img src={photo5} alt="" />
        <img src={photo6} alt="" />
        <img src={photo7} alt="" />
        <img src={photo8} alt="" />
        <img src={photo9} alt="" />
        <img src={photo10} alt="" />
        {/* <img src={photo11} alt="" /> */}
        <img src={photo12} alt="" />
        {/* <button>
          <LayoutGridCircles /> <br />
          More <br />
          categories
        </button> */}
      </div>
      <div className="title">
        <h1>featured products</h1>
      </div>
    </div>
  );
};

export default Hero;
