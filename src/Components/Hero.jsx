import './Hero.css'
import logo1 from '/profile_img.png'
export const Hero = () => {
  return (
    <div className='hero-section'>
        <div className='profile-img-container'>
            <img src={logo1} />

        </div>
        <h2 className='hero-title'><b>Hi, I'm Nithyashree</b> — Crafting Web Experiences with Precision & Passion</h2>
        <p className='hero-details'>I’m a Computer Science student and MERN stack developer with a knack for building sleek, responsive, and user-focused web applications. Let’s turn ideas into impactful digital solutions.</p>
         <div className="hero-section-btns">
              <a href='#contact'><div className='connect-btn'>Connect with me</div> </a>
           <a  target="_blank" 
            rel="noopener noreferrer" href='https://drive.google.com/file/d/1O2WwuJ4YPXW2-hDvomEWjfB5807p4boC/view?usp=drive_link' ><div className='resume-btn'>Resume</div></a>  
         </div> 
    </div>
  )
}
