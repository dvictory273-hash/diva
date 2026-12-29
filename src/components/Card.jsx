import "./card.css";
import img1 from "../assets/woman.png";
import img2 from "../assets/style.png";
import img3 from "../assets/finegirl.png";
const Card = () => {
  return (
    <section className="down-section">
      <article className="down-section-card">
        <div className="card-holder">
          <h2>
            Free Delivery <br />
            Nationwide
          </h2>
          <p>On orders above 50,000</p>
          <button>shop now </button>
        </div>
        <div className="card-image">
          <img src={img1} alt="" />
        </div>
      </article>
      <article className="down-section-card">
        <div className="card-holder">
          <h2>
            Beauty Essencials <br />
            up to 50% off
          </h2>
          <button>shop beauty </button>
        </div>
        <div className="card-image">
          <img src={img2} alt="" />
        </div>
      </article>
      <article className="down-section-card">
        <div className="card-holder">
          <h2>
            Fashion Deals <br />
            You'll love
          </h2>
          <p>save more, slay more!</p>
          <button>shop deals </button>
        </div>
        <div className="card-image">
          <img src={img3} alt="" />
        </div>
      </article>
    </section>
  );
};

export default Card;
