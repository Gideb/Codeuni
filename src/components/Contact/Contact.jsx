import React from "react";
import "./Contact.css";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3da9f9e5-393f-41e1-a0ca-57f3520b63c9");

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
        <h3>
          Send us a message <i className="fas fa-envelope-open"></i>
        </h3>
        <p>
          Feel free to reach out to us through our contact form or find our
          contact information below. Your feedback, questions an suggestioins
          are important to us as we strive to provide exceptional services to
          our university community.
        </p>
        <ul>
          <li>
            <i className="fas fa-envelope"></i>
            Contact@codeuni.com
          </li>
          <li>
            <i className="fas fa-phone"></i>
            +233-55-264-9953
          </li>
          <li>
            <i className="fas fa-location-dot"></i>
            77 somewhere, Earth <br /> MA 03944, Mars
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label htmlFor="name"> Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            required
          />

          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            required
          />

          <label htmlFor="message">Your message</label>
          <textarea
            name="message"
            id="message"
            rows={6}
            placeholder="Enter Your Message Here"
            required
          ></textarea>

          <button type="submit" className="btn dark-btn">
            Send Message <i className="fas fa-arrow-right"></i>{" "}
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
