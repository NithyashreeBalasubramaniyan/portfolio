import './About.css'
import theme_pattern from '/theme_pattern.svg'
import RobotFollow  from './RobotFollow'
import Stats from './Stats'

export const About = () => {
  return (
    <div id='about' className='about-section'>
      <div className='about-title-block'>
        <h1 className='about-title'>About</h1>
        <img className='about-theme' src={theme_pattern} />

      </div>
      
      <div className="about-sec-col">
        <div className="about-sec-left">
          <RobotFollow/>

        </div>
        <div className="about-sec-right">
         
          <p className='about-me'>I am a passionate Computer Science Engineering student with a strong interest in web development, particularly using the MERN stack. I enjoy building efficient, user-friendly, and visually appealing applications that solve real-world problems. My projects range from dynamic web applications to innovative prototypes, showcasing my skills in both frontend and backend development. I am eager to learn new technologies, take on challenges, and contribute to impactful projects that make a difference.
          </p>
         
         
           <span className='skil-block'>
            <b>React</b>
            <hr style={{ width: "80%" }} className='hr-skills'/>

          </span>
           <span className='skil-block'>
            <b>Node.js</b>
            <hr style={{ width: "50%" }} className='hr-skills'/>

          </span>
           <span className='skil-block'>
            <b>Express.js</b>
            <hr style={{ width: "70%" }} className='hr-skills'/>

          </span>
           <span className='skil-block'>
            <b>MongoDB</b>
            <hr style={{ width: "60%" }} className='hr-skills'/>

          </span>
           <span className='skil-block'>
            <b>MySQL</b>
            <hr style={{ width: "70%" }} className='hr-skills'/>

          </span>
         


        </div>
      </div>
        <Stats />
    </div>
  )
}
