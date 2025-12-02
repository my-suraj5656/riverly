import React, { useRef } from "react";
import "../../assets/css/landing/landing.css";
import cardimg9 from "../../assets/images/Frame 656.png";

const Sec9CardSlider = ({ mock, sec }) => {
  const sliderRef = useRef(null);
  const CARD_WIDTH = 23 * 16;

  const handlePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -CARD_WIDTH, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: CARD_WIDTH, behavior: "smooth" });
    }
  };

  return (
    <div className="position-relative mt-4">
      {/* Scrollable row */}
      <div
        ref={sliderRef}
        className="sec-5-bottom d-flex gap-4 overflow-auto no-scrollbar align-items-center"
        style={{
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          whiteSpace: "nowrap",
          padding: "2rem",
        }}
      >
        {mock.map((spot, index) => (
          <div
            key={index}
            className="card flex-shrink-0 border-0 shadow-sm"
            style={{
              width: "280px",
              height: "285px",
              scrollSnapAlign: "start",
              borderRadius: "1rem",
              overflow: "hidden",
              marginBottom: "2rem",
            }}
          >
            <div className="card-body card-bg text-start">
              <h5 className="card-title text-break py-1">{spot.title}</h5>
              <p className="text-wrap py-1">{spot.description}</p>
              <p>{spot.location}</p>
            </div>

            <div className="py-3">
              <img
                src={cardimg9}
                alt="Not Available"
                width="248px"
                height="48px"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Prev Button */}
      <button
        onClick={handlePrev}
        className="btn btn-light position-absolute top-50  translate-middle-y shadow"
        style={{
          left: "0px",
          borderTopRightRadius: "50%",
          borderBottomRightRadius: "50%",
          zIndex: 10,
        }}
      >
        <i className="bi bi-chevron-left"></i>
      </button>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className={` ${
          sec === "sec8"
            ? "nextbtn  btn btn-light position-absolute top-50  translate-middle-y shadow"
            : "btn btn-light position-absolute top-50  translate-middle-y shadow"
        }`}
        style={{
          right: "0px",
          borderTopLeftRadius: "50%",
          borderBottomLeftRadius: "50%",
          zIndex: 10,
        }}
      >
        <i className="bi bi-chevron-right"></i>
      </button>
    </div>
  );
};

export default Sec9CardSlider;
