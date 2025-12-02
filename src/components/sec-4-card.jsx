import React from 'react'

const Card_Sec_4 = ({ row, rowIndex }) => {
    return (
        <>
            <div className="row" key={rowIndex}>
                {row.map((image, colIndex) => (
                    <div className="col-md-4 mb-4" key={colIndex}>
                        <div
                            style={{
                                position: "relative",
                                width: "100%",
                                height: "155px",
                                overflow: "hidden",
                                borderRadius: "12px"
                            }}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="img-fluid"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />

                            {/* City name on image */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: "8px",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    color: "white",
                                    fontWeight: "600",
                                    textShadow: "0 0 4px rgba(0,0,0,0.8)",
                                }}
                            >
                                {image.place}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Card_Sec_4;
