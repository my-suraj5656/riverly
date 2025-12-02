import React from "react";
import "../assets/css/landing/landing.css";

const Accordion = ({ item, i: index }) => {
  return (
    <div className="accordion-item p-2">
      <h2 className="accordion-header" id={`heading${item.id}`}>
        <button
          id="acc-header"
          className={`fw-semibold accordion-button text-color ${
            index !== 0 ? "collapsed" : ""
          }`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse${item.id}`}
          aria-expanded={index === 0 ? "true" : "false"}
          aria-controls={`collapse${item.id}`}
        >
          {item.heading}
        </button>
      </h2>

      <div
        id={`collapse${item.id}`}
        className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
        aria-labelledby={`heading${item.id}`}
        data-bs-parent="#accordionExample"
      >
        <div
          style={{
            color: "rgba(5, 47, 51, 1)",
          }}
          className="accordion-body"
        >
          <strong>{item.body.split(".")[0]}.</strong>
          {item.body.substring(item.body.indexOf(".") + 1)}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
