import React, { useEffect, useRef } from "react";
import "./Testimonials.css";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
  /* sliding effect with buttons */
  const slider = useRef(null);
  const tx = useRef(0);
  const intervalRef = useRef(null);

  const step = 25;
  const end = -50;
  const start = 0;

  /* next button */
  const slideForward = () => {
    if (tx.current <= end) {
      tx.current = start;
    } else {
      tx.current -= step;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };
  /* back button */
  const slideBackward = () => {
    if (tx.current >= start) {
      tx.current = end;
    } else {
      tx.current += step;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };

  /* auto sliding effect */
  const startAutoSlide = () => {
    intervalRef.current = setInterval(slideForward, 4000);
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoSlide();

    return () => stopAutoSlide(); // cleanup
  });

  return (
    <div className="testimonials">
      <i className="fas fa-arrow-right next-btn" onClick={slideForward}></i>
      <i className="fas fa-arrow-left back-btn" onClick={slideBackward}></i>

      <div className="slider">
        <ul
          ref={slider}
          onMouseEnter={stopAutoSlide}
          onMouseLeave={startAutoSlide}
        >
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Kwame Busia</h3>
                  <span>Codeuni, Mars</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Codeuni was one of the best
                decisions I ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Kwesi Mumbai </h3>
                  <span>Codeuni, Jupiter</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Codeuni was one of the best
                decisions I ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Obaa Cee</h3>
                  <span>Codeuni, Pluto</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Codeuni was one of the best
                decisions I ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>Akokoa Patrick</h3>
                  <span>Codeuni, Jupiter</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Codeuni was one of the best
                decisions I ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
