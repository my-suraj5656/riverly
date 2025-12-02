import React, { useRef } from "react";
import "../../assets/css/landing/landing.css";

const Sec11CardSlider = ({ mock }) => {
  const sliderRef = useRef(null);

  return (
    <div
      ref={sliderRef}
      className="p-4 no-scrollbar"
      style={{
        display: "flex",
        gap: "1.7rem",
        overflowX: "auto",
        overflowY: "hidden",
        scrollSnapType: "x mandatory",
        scrollBehavior: "smooth",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {mock.map((item, i) => (
        <div
          key={i}
          className="card"
          style={{
            flex: "0 0 auto",
            scrollSnapAlign: "start",
            height: "425px",
            width: "384px",
            borderRadius: "1rem",
            overflow: "hidden",
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              height: "270px",
              width: "100%",
              objectFit: "cover",
            }}
          />

          <div className="card-body">
            <div className="d-flex justify-content-between">
              <div className="d-flex align-items-center gap-2">
                <item.icon color="blue" size={18} />
                <p className="fw-semibold m-0 ">{item.name}</p>
              </div>
              <p className="m-0">{item.date}</p>
            </div>

            <p className="text-start mt-3 text-color2">{item.description}</p>

            <div className="text-start">
              <button className="btn11 text-color">
                Explore <i className="bi p-1 bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sec11CardSlider;
