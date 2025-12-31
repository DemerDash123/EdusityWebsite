import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../../public/images/next-icon.png";
import back_icon from "../../../public/images/back-icon.png";
import user_1 from "../../../public/images/user-1.png";
import user_2 from "../../../public/images/user-2.png";
import user_3 from "../../../public/images/user-3.png";
import user_4 from "../../../public/images/user-4.png";
export default function Testimonials() {
  const slider = useRef();
  const nextSlide = useRef();
  const backSlide = useRef();
  let tx = 0;
  function slideForward() {
    if (tx > -50) {
      tx -= 25;
      slider.current.style.transform = `translateX(${tx}%)`;
      backSlide.current.style.background = `#212ae0`;
    }
    if (tx === -50) {
      nextSlide.current.style.background = `gray`;
    }
  }

  function slideBackward() {
    if (tx < 0) {
      tx += 25;
      slider.current.style.transform = `translateX(${tx}%)`;
      nextSlide.current.style.background = `#212ae0`;
    }
    if (tx === 0) {
      backSlide.current.style.background = `gray`;
    }
  }

  return (
    <div className="Testimonials">
      <img
        ref={nextSlide}
        className="next-btn"
        src={next_icon}
        alt="next_icon"
        onClick={slideForward}
      />
      <img
        ref={backSlide}
        className="back-btn"
        src={back_icon}
        alt="back_icon"
        onClick={slideBackward}
      />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="user_1" />
                <div>
                  <h3>William Jackson</h3>
                  <span>UI/UX Designer</span>
                </div>
              </div>
              <p>
                "Edusity has transformed my career. The courses are
                comprehensive and the instructors are top-notch. Highly
                recommend!"
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="user_2" />
                <div>
                  <h3>Sara Smith</h3>
                  <span>Engineer</span>
                </div>
              </div>
              <p>
                "The learning experience at Edusity has been phenomenal. The
                platform is user-friendly, and the content is relevant and
                up-to-date. I've gained skills that have boosted my career."
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="user_3" />
                <div>
                  <h3>John Doe</h3>
                  <span>Developer</span>
                </div>
              </div>
              <p>
                I love the flexibility that Edusity offers. Being able to learn
                at my own pace has made a huge difference. The community is also
                very supportive, which keeps me motivated."
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="user_4" />
                <div>
                  <h3>Jack Smith</h3>
                  <span>Designer</span>
                </div>
              </div>
              <p>
                "Edusity's courses are well-structured and easy to follow. The
                instructors are knowledgeable and always willing to help. I've
                learned so much in such a short time."
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
