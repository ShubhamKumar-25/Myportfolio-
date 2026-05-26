import React from "react";
import "./Card.css";

const Card = ({ title, image, type }) => {
  return (
    <div className={`card ${type === "project" ? "project-card" : ""}`}>
      <h1>{title}</h1>

      <div className="hovercard">
        <img src={image} alt={title} />
      </div>
    </div>
  );
};

export default Card;
