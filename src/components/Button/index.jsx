import React from "react";

const Button = ({ label, variant = "secondary", onClick }) => {
  return (
    <button className={`btn btn-${variant} fs-4 fw-bold`} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
