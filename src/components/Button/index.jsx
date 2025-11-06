import Style from "./button.module.scss";

const Button = ({ text, className = "", onClick }) => {
  return (
    <button className={`${Style.button} ${className}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
