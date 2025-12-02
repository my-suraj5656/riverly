import React, { useState } from "react";
import "../../assets/css/landing/landing.css";
import img750 from "../../assets/images/Frame 750 (1).png";
import imgGroup from "../../assets/images/Group 815.png";
import "bootstrap-icons/font/bootstrap-icons.css";
import Card_Sec_4 from "../../components/sec-4-card";
import img9 from "../../assets/images/Frame 698.png";
import {
  Card,
  CardSlider,
} from "../../components/hero-section/sec-3-cardSlider";
import Sec5CardSlider from "../../components/hero-section/sec-5-cardSlider";
import {
  countries,
  countries10,
  travelSpots,
  accordionItems,
  cards,
  images,
  DynamicGrid,
  cards_7,
  travelSpots2,
  mock9,
  cruiseSpot10,
  mocks11,
} from "../../utils/mock.js";
import Sec9CardSlider from "../../components/hero-section/sec-9-cardSlider.jsx";
import Sec10CardSlider from "../../components/hero-section/sec-10-cardSlider.jsx";
import Sec11CardSlider from "../../components/hero-section/sec-11-cardSlider.jsx";
import Accordion from "../../components/accordians.jsx";

const Hero = () => {
  const slides = cards;
  const gridRows = DynamicGrid(images);

  return (
    <div className="hero-wrapper">
      {/* section-1 */}
      <div className="hero-content">
        {/* navbar */}
        <nav className="nav-wrapper">
          <div className="nav-content">
            <ul>
              <img src={imgGroup} alt="Not Available" />
              <li className="d-none d-md-block">
                <a href="#">Destination</a>
              </li>
              <li className="d-none d-md-block">
                <a href="#">Idees sejour</a>
              </li>
              <li className="d-none d-lg-block">
                <a href="#">Nos bateaux</a>
              </li>
              <li className="d-none d-lg-block">
                <a href="#">Experience Riverly</a>
              </li>
              <li>
                <a
                  href="#"
                  className="bg-warning px-2 py-1 rounded text-danger"
                >
                  Bons plans
                </a>
              </li>
            </ul>

            {/* hide whole right menu on small screens */}
            <ul className="d-none d-lg-flex">
              <li>
                <a href="#" className="bg-success text-white px-2 py-1 rounded">
                  Devis
                </a>
              </li>
              <li>
                <a href="#" className="bg-success text-white px-2 py-1 rounded">
                  Reservation rapide
                </a>
              </li>
              <li>
                <a href="#" className="bg-white text-success px-2 py-1 rounded">
                  <i className="bi bi-telephone"></i>
                  +3335777777
                </a>
              </li>
              <li>
                <a href="#">Fr</a>
              </li>
            </ul>
          </div>
        </nav>

        {/* mid-content */}
        <div className="mid-wrapper">
          <div className="mid-content">
            <h1>
              Vivez la croisiere <br /> fluviale, autrement.
            </h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas
              tempora,
              <br /> itaque ut necessitatibus quaerat reiciendis! Autem quaerat
              dicta perspiciatis aspernatur suscipit <br /> vitae quasi nulla
              commodi temporibus labore. Cum, excepturi ut?
            </p>
            <img src={img750} alt="" />
            <p className="mt-2">
              Plonger dans aventure
              <i className="bi bi-arrow-right"></i>
            </p>
          </div>
        </div>

        {/* bottom-content */}
        <div className="bottom-wrapper">
          <div className="bottom-upper flex-wrap text-center text-md-start">
            <div className="bottom-button btn1">Recherche par Lorem.</div>
            <div className="bottom-button btn2">Lorem, ipsum dolor.</div>
          </div>

          <div className="bottom-lower flex-wrap align-items-center justify-content-center justify-content-md-around text-center text-md-start p-2">
            <div className="col-md-2 mb-2">
              <p>Destination</p>
              <input
                type="text"
                className="w-100 small-input"
                placeholder="Bourgogne et environs"
              />
            </div>
            <div className="col-md-2 mb-2">
              <p>Destination</p>
              <input
                type="text"
                className="w-100 small-input"
                placeholder="Bourgogne et environs"
              />
            </div>
            <div className="col-md-2 mb-2">
              <p>Destination</p>
              <input
                type="text"
                className="w-100 small-input"
                placeholder="Bourgogne et environs"
              />
            </div>
            <div className="col-md-2 mb-2">
              <p>Destination</p>
              <input
                type="text"
                className="w-100 small-input"
                placeholder="Bourgogne et environs"
              />
            </div>

            <button className="btn btn-bottom-right text-white border-0 rounded mt-3 mt-md-0">
              Lancer ma recherche <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* section-2 */}
      <div className="section-2-wrapper">
        <div className="section-2-content d-flex flex-column flex-lg-row">
          <div className="left">
            <h2 style={{ color: "rgba(29, 108, 84, 1)" }}>
              Lorem ipsum dolor sit amet{" "}
              <span style={{ color: "rgb(39, 168, 129)" }}>
                consectetur adipisicing
              </span>
              .
            </h2>
            <p
              style={{
                color: "rgba(21, 21, 21, 1)",
              }}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente
              quidem blanditiis fuga laboriosam nihil veritatis asperiores
              error, dolorum culpa fugiat aliquam ullam, perspiciatis odit
              deleniti, nisi dolores? Animi, totam mollitia.
            </p>
          </div>
          <div className="right">
            <div className="accordion w-100" id="accordionExample">
              {accordionItems.map((item, i) => (
                <div key={item.id}>
                  <Accordion item={item} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* section-3 */}
      <div className="section-3-wrapper">
        <div className="section-3-content">
          <div className="top">
            <h5>Lorem ipsum dolor sit.</h5>
            <button className="btn text-danger border border-danger border-2 rounded p-2">
              Lorem ipsum dolor sit.
              <i className="bi bi-arrow-right p-2"></i>
            </button>
          </div>
          <div className="bottom mt-4">
            <CardSlider slides={slides} />
          </div>
        </div>
      </div>

      {/* section-4 */}
      <div className="section-4-wrapper">
        <div className="section-4-content">
          <div className="sec-4-top p-2">
            <h1>Nos destinations de location de bateau</h1>
            <p>
              Toutes nos destination <i className="bi bi-arrow-right"></i>{" "}
            </p>
          </div>
          <div className="sec-4-bottom p-2">
            <div className="row">
              <div className="left-4 col-lg-8 col-md-12">
                {/* Nested dynamic grid */}
                <h5 className="text-start">India Destination</h5>
                <div>
                  {gridRows.map((row, rowIndex) => (
                    <div key={rowIndex}>
                      <Card_Sec_4 row={row} rowIndex={rowIndex} />
                    </div>
                  ))}
                </div>
                <h5 className="text-start">France Destination</h5>
                <div>
                  {gridRows.map((row, rowIndex) => (
                    <div key={rowIndex}>
                      <Card_Sec_4 row={row} rowIndex={rowIndex} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="right-4 col-lg-4 col-md-12 pt-2">
                <div className="img-container">
                  <img className="right-img"></img>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* section-5 */}
      <div className="sec-5-wrapper mt-5">
        <div className="sec-5-content">
          {/* heading */}
          <h1 className="text-center text-white p-5">
            Nos Croisieres fluviales
          </h1>

          {/* sec-5-mid */}
          <div className="sec-5-mid p-4">
            <div className="d-flex justify-content-center flex-row flex-wrap gap-4 mt-3">
              {countries.map((label, index) => (
                <button
                  key={index}
                  className="btn sec-5-btn rounded-5 px-4 py-2"
                >
                  {label}
                </button>
              ))}
              <button
                className="btn text-white 
                            sec-btn-right"
              >
                Toutes nos croisieres fluviales
                <i className="bi p-2 bi-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="sec-5-bottom">
            <Sec5CardSlider travelSpots={travelSpots} />
          </div>
        </div>
      </div>

      {/* section-6 */}
      <div className="sec-6-wrapper">
        <div className="sec-6-content">
          <h1 className="text-start pb-3">Riverly, ipsum dolor sit</h1>

          <div className="sec-6-mid">
            <div className="left-6">
              <p className="top-6 m-0 p-4">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Repudiandae necessitatibus consequuntur assumenda iste est,
                exercitationem dolor hic odio repellendus aspernatur recusandae
                porro elit. Repudiandae omnis nobis doloribus reprehenderit
                ipsam animi deleniti voluptate dicta! Doloremque molestiae
                recusandae ipsa.
              </p>
              <p className="bottom-6 m-0 p-4">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere
                ipsa culpa adipisci alias harum illo, velit elit. Repudiandae
                eligendi. Impedit, asperiores aspernatur accusamus fugit
                accusantium cumque voluptas doloribus laudantium eligendi?
                Libero mollitia, natus asperiores placeat tempore cupiditate!
              </p>
            </div>
            <div className="right-6"></div>
          </div>
        </div>
      </div>

      {/* section-7 */}
      <div className="sec-7-wrapper">
        <div className="sec-7-content">
          <h1>Lorem ipsum dolor sit.</h1>
          <div className="sec-7-mid py-4">
            <div className="row">
              {cards_7?.map((obj, i) => {
                return (
                  <div
                    key={i}
                    className="col-md-6 py-3 d-flex justify-content-center align-items-center"
                  >
                    <Card obj={obj} btn={true} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* section-8 */}
      <div className="sec-8-wrapper">
        <div className="sec-8-content">
          <div className="d-flex justify-content-between pt-3 px-5">
            <h2>Lorem ipsum dolor sit amet.</h2>
            <button className="btn btn-bottom-right text-white border-0 rounded  mt-md-0">
              Lancer ma recherche <i className="bi bi-arrow-right"></i>
            </button>
          </div>

          <div className="sec-8-bottom">
            <Sec5CardSlider travelSpots={travelSpots2} sec="sec8" />
          </div>
        </div>
      </div>

      {/* section-9 */}
      <div className="sec-9-wrapper">
        <div className="sec-9-content">
          <div className="sec-9-top">
            <h2>Lorem ipsum dolor sit.</h2>
            <img src={img9} alt="Not Available" height="66px" width="166px" />
          </div>

          <div className="sec-9-bottom">
            <Sec9CardSlider mock={mock9} />
          </div>
        </div>
      </div>

      {/* section-10 */}
      <div className="sec-10-wrapper">
        <div className="sec-10-content">
          {/* heading */}
          <h1 className="text-center text-white p-4">
            Nos Croisieres fluviales
          </h1>

          {/* sec-5-mid */}
          <div className="sec-10-mid ">
            <div className="d-flex justify-content-center flex-wrap gap-3 ">
              {countries10.map((label, i) => (
                <button
                  key={i}
                  className={`btn sec-5-btn rounded-5 px-3 py-2 ${
                    i === 4 || i === 5 ? "cat-10 px-3" : ""
                  }`}
                >
                  {label}
                </button>
              ))}
              <button className="btn text-white sec-btn-right">
                Toutes nos croisieres fluviales,
                <i className="bi p-2 bi-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="sec-10-bottom">
            <Sec10CardSlider mock={cruiseSpot10} />
          </div>
        </div>
      </div>

      {/* section-11 */}
      <div className="sec-11-wrapper">
        <div className="sec-11-content">
          <div className="sec-11-top py-4">
            <h2>Le Blog Riverly</h2>
            <button className="btn border-bottom">
              Toutes nos croisieres fluviales
              <i className="bi p-2 bi-arrow-right"></i>
            </button>
          </div>
          <div className="sec-11-bottom">
            <Sec11CardSlider mock={mocks11} />
          </div>
        </div>
      </div>

      {/* section-12 */}
      <div className="sec-12-wrapper">
        <div className="sec-12-content">
          <div className="sec-12-top m-5">
            <h1>Lorem, ipsum dolor.</h1>
          </div>
          <div className="sec-12-bottom">
            <div className="accordion w-100" id="accordionExample">
              {accordionItems.map((item, i) => (
                <div key={item.id}>
                  <Accordion item={item} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
