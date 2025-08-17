import { useState } from "react";
import "./Contact.css";
import theme_pattern from "/theme_pattern.svg";
import mail_icon from "/mail_icon.svg";
import location_icon from "/location_icon.svg";
import call_icon from "/call_icon.svg";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.target);

   formData.append("access_key", import.meta.env.VITE_API_KEY);


    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        toast.success("Form Submitted Successfully ✅", {
          position: "top-right",
          autoClose: 3000,
        });
        event.target.reset();
      } else {
        toast.error(`❌ ${data.message}`, {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };
  

  return (
    <div id="contact" className="contact">
      <div className="contact-title-block">
        <h1 className="contact-title">Get in Touch</h1>
        <img className="contact-theme" src={theme_pattern} alt="Theme Pattern" />
      </div>

      <div className="contact-main">
        <div className="contact-left">
          <h2>Let’s Talk</h2>
          <p>
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision. Feel free to reach out —
            whether it’s for collaboration, freelance work, or just to say hi!
          </p>

          <div className="contact-mini-div">
            <img src={call_icon} alt="Call" />
            <p>+91 8056735655</p>
          </div>
          <div className="contact-mini-div">
            <img src={mail_icon} alt="Email" />
            <p>balanithyashree2004@gmail.com</p>
          </div>
          <div className="contact-mini-div">
            <img src={location_icon} alt="Location" />
            <p>Thirukkadaiyur, Mayiladuthurai, Tamil Nadu</p>
          </div>
        </div>

        <div className="contact-right">
          <form onSubmit={onSubmit}>
            <label htmlFor="name">Your Name</label>
            <input name="name" type="text" placeholder="Enter your name here" required />
            
            <label htmlFor="email">Your Email</label>
            <input name="email" type="email" placeholder="Enter your Email id here" required />
            
            <label htmlFor="message">Message</label>
            <textarea name="message" rows={7} placeholder="Share your ideas.." required />
            
            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Submit Now"}
            </button>
          </form>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
};
