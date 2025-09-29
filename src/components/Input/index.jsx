import React from "react";

const Input = ({ value }) => {
  return (
    <input
      type="text"
      className="form-control text-end fs-3 fw-bold bg-dark text-white border-0 rounded p-3"
      readOnly
      value={value}
    />
  );
};

export default Input;
