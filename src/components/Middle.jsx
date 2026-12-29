import "./middle.css";

const Middle = (props) => {
  return (
    <div className="card-items" key={props.id}>
      <img src={props.img} alt="" />
      <p> {props.title}</p>
      <p>{props.price}</p>
      <button>add to cart</button>
    </div>
  );
};

export default Middle;
