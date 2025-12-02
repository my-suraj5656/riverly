import React, { useRef } from "react";
import "../../assets/css/landing/landing.css";

const Sec5CardSlider = ({ travelSpots, sec }) => {
  // console.log(travelSpots);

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
        {travelSpots.map((spot, index) => (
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
                height: "270px",
                width: "100%",
                objectFit: "cover",
              }}
            />
            <div className="card-body card-bg text-start">
              <div className="d-flex gap-1 ">
                <p className="fw-semibold text-break">{spot.country}</p> {"/"}
                <p className="fw-semibold text-break">{spot?.region}</p>
              </div>
              <h5 className="card-title text-break">{spot.title}</h5>
              <div className="d-flex justify-content-between pt-2">
                <div>
                  <p>{spot?.departure}</p>
                  <p>{spot?.arrival}</p>
                </div>
                <div>
                  <p>{spot?.tripType}</p>
                  <p>{spot?.duration}</p>
                </div>
              </div>
              <p className="text-wrap">{spot.description}</p>
            </div>

            <div
              className={`card flex-shrink-0 border-0 d-flex bg-color flex-column mb-4 ${
                sec !== "sec8" ? "bg-transparent bg-color" : ""
              }`}
            >
              <p>{spot?.price}</p>
              <button
                className={`${
                  sec === "sec8"
                    ? "btn-bottom-right text-white border-0 rounded btn-8"
                    : "sec-5-btn-bottom"
                }`}
              >
                Explore <i className="bi p-1 bi-arrow-right"></i>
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

export default Sec5CardSlider;
