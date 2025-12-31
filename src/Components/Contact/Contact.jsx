import React from "react";
import "./Contact.css";
import msg_icon from "../../../public/images/msg-icon.png";
import email_icon from "../../../public/images/mail-icon.png";
import phone_icon from "../../../public/images/phone-icon.png";
import address_icon from "../../../public/images/location-icon.png";
import white_arrow from "../../../public/images/white-arrow.png";

export default function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "886bfec7-bfce-4b85-b5a8-6a6f5bb79825");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact-col">
        <h1>
          Send us a message <img src={msg_icon} alt="Message Icon" />
        </h1>
        <p>
          Feel free to get in touch with us and let us know how we can help you.
        </p>
        <ul>
          <li>
            <img src={email_icon} alt="Email Icon" />
            Contact@info.com
          </li>
          <li>
            <img src={phone_icon} alt="Phone Icon" />
            9399234123
          </li>
          <li>
            <img src={address_icon} alt="Address Icon" />
            Address: 123 Street, City, Country
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
          />
          <label htmlFor="message">Write Your Message Here</label>
          <textarea
            name="message"
            id="6"
            placeholder="Enter Your Message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit
            <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
}
