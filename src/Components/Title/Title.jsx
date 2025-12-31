import React from "react";
import "./Title.css";

export default function Title({ title, subtitle }) {
  return (
    <div className="title">
      <p>{title}</p>
      <h2>{subtitle}</h2>
    </div>
  );
}
