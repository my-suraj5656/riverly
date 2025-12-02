import React, { useRef } from "react";
import "../../assets/css/landing/landing.css";

const Card = ({ obj, btn }) => {
    return (
        <div
            className="card d-flex flex-row p-2"
            style={{
                width: "33rem",
                minWidth: "15rem",
                height: "235px",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "rgba(0, 0, 0, 0.35)",
            }}
        >
            <img
                src={obj.img}
                alt={obj.title}
                style={{ width: "50%", height: "210px", objectFit: "cover", borderRadius: "5px" }}
            />

            <div
                className="p-3 d-flex flex-column justify-content-around"
                style={{ flex: 1, whiteSpace: "normal" }}
            >

                <h4 className="mb-2 d-flex align-items-center gap-2">
                    {obj.icon}
                    <span className="fs-5">{obj.title}</span>
                </h4>

                <p
                    className="mb-2 text-muted"
                    style={{ fontSize: "14px", wordWrap: "break-word", whiteSpace: "normal" }}
                >
                    {obj.text}
                </p>
                <button className={`${btn ? "sec-5-btn-bottom" : "btn btn-bottom-right text-white border-0 rounded mt-3 mt-md-0"}`}>View More
                    {btn ? <i className="bi bi-arrow-right ms-2"></i> : null}
                </button>
            </div>

        </div>
    );
};

const CardSlider = ({ slides }) => {

    const sliderRef = useRef(null);

    const CARD_WIDTH = 33 * 16;

    const handlePrev = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({
                left: -CARD_WIDTH,
                behavior: "smooth",
            });
        }
    };

    const handleNext = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({
                left: CARD_WIDTH,
                behavior: "smooth",
            });
        }
    };

    return (
        <div>
            <div
                ref={sliderRef}
                className="d-flex gap-4 p-3 overflow-auto no-scrollbar align-items-center"
                style={{
                    scrollSnapType: "x mandatory",
                    scrollBehavior: "smooth",
                    whiteSpace: "nowrap",
                }}
            >
                {slides.map((obj, idx) => (
                    <div
                        key={idx}
                        className="d-flex gap-4"
                        style={{
                            scrollSnapAlign: "start",
                        }}
                    >
                        <Card obj={obj} />
                    </div>
                ))}
            </div>

            {/* Prev button */}
            <button
                onClick={handlePrev}
                className="btn btn-left"
            >
                <i className="bi bi-arrow-left"></i>
            </button>

            {/* Next button */}
            <button
                onClick={handleNext}
                className="btn btn-right"
            >
                <i className="bi bi-arrow-right"></i>
            </button>
        </div>
    );
};

export { CardSlider, Card };
