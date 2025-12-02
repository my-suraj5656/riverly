import React, { useRef } from "react";
import "../../assets/css/landing/landing.css";

const Sec10CardSlider = ({ mock, sec }) => {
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
        className="d-flex gap-4 overflow-auto no-scrollbar align-items-center"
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
              width: "23rem",
              scrollSnapAlign: "start",
              borderRadius: "1rem",
              overflow: "hidden",
              marginBottom: "2rem",
            }}
          >
            <img
              src={spot.image}
              alt={spot.country}
              style={{
                height: "200px",
                width: "100%",
                objectFit: "cover",
              }}
            />
            <div className="card-body card-bg text-start color10">
              <h4 className="color10 card-title text-break">{spot.title}</h4>
              <div className="d-flex color10 justify-content-between pt-2">
                <p>{spot?.cabins}</p>
                <p>{spot?.bathrooms}</p>
                <p>{spot?.ac}</p>
              </div>
              <p className="text-wrap">{spot.description}</p>
            </div>

            <div className="color-bg mb-2">
              <p>{spot?.price}</p>
              <button className={"p-1 bg10color"}>
                {spot.cta} <i className="bi p-1 bi-arrow-right"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Prev Button */}
      <button
        onClick={handlePrev}
        className="btn btn-light position-absolute top-50  translate-middle-y shadow"
        style={{
          left: "-67px",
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
          right: "-67px",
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

export default Sec10CardSlider;
