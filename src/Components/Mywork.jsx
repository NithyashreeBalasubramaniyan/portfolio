import React from "react";
import { FaArrowRight } from "react-icons/fa";

import theme_pattern from "/theme_pattern.svg"; // adjust path if needed
import "./Mywork.css";
import project1_img from '/project1.png'; // Tomato
import project2_img from '/project2.png'; // Quick Chat
import project3_img from '/project3.png'; // Quick.AI
import project4_img from '/project4.png'; // Movie Hunt
import project5_img from '/project5.png'; // BMI Calculator
import project6_img from '/project6.png';

const Mywork = () => {

 const mywork_data = [
  {
    w_img: project1_img,
    w_name: "Tomato - Food Delivery App",
    title: "Tomato - Food Delivery Platform",
    description: "A responsive food delivery application where users can browse menus, place orders, and track delivery status in real time.",
    tech_stack: "React, Node.js, Express.js, MongoDB, Socket.IO, Tailwind CSS",
    link: "https://fooddelivery-app-frontend-ax6p.onrender.com/"
  },
  {
    w_img: project2_img,
    w_name: "Quick Chat - Real-time Messaging",
    title: "Quick Chat - Chat Application",
    description: "A secure, real-time chat application with authentication, chat rooms, and message notifications.",
    tech_stack: "React, Node.js, Express.js, MongoDB, Socket.IO, Context API",
    link: "https://chat-app-client-silk-ten.vercel.app/"
  },
  {
    w_img: project3_img,
    w_name: "Quick.AI - AI SaaS Platform",
    title: "Quick.AI - AI SaaS Platform",
    description: "An AI-powered platform providing multiple SaaS tools like text generation, summarization, and Q&A.",
    tech_stack: "React, Next.js, Node.js, OpenAI API, Tailwind CSS",
    link: "https://quick-ai-frontend-two.vercel.app/"
  },
  {
    w_img: project4_img,
    w_name: "Movie Hunt - Movie Suggestion App",
    title: "Movie Hunt - Movie Recommendation",
    description: "A movie suggestion platform that recommends trending and top-rated movies with search functionality.",
    tech_stack: "React, TMDb API, Tailwind CSS",
    link: "https://movie-hunt-peach.vercel.app/"
  },
  {
    w_img: project5_img,
    w_name: "BMI Calculator",
    title: "BMI Calculator",
    description: "A simple BMI calculator that computes Body Mass Index based on height and weight.",
    tech_stack: "React, CSS",
    link: "https://bmi-calc-dbs7.vercel.app/"
  },
  {
    w_img: project6_img,
    w_name: "Booksky - Notes for Books",
    title: "Booksky - Book Notes App",
    description: "A note-taking application designed specifically for summarizing and storing notes for books.",
    tech_stack: "HTML, CSS, JavaScript",
    link: "https://booksky-tr21.vercel.app/"
  }
];


  return (
    <div id='mywork' className="mywork-section">
      {/* Title Block */}
      <div className="mywork-title-block">
        <h1 className="mywork-title">My Works</h1>
        <img className="mywork-theme" src={theme_pattern} alt="theme pattern" />
      </div>

      {/* Cards */}
      <div className="mywork-container">
        {mywork_data.map((work, index) => (
          <div className="work-card" key={index}>
            <div className="work-card-inner">
              {/* Front Side */}
              <div className="work-card-front">
                <img src={work.w_img} alt={work.w_name} />
              </div>
              {/* Back Side */}
              <div className="work-card-back">
                <h3>{work.title || work.w_name}</h3>
                <p className="work-desc">{work.description || "No description available."}</p>
                {work.link && (
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit-btn"
                  >
                    Visit <FaArrowRight className="arrow-icon" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mywork;
