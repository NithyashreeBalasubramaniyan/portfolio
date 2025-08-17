import './Footer.css'
import logo from '/logo2.png';
import user_icon from '/user_icon.svg'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
export const Footer = () => {
   

  return (
    <div className='footer'>
        <div className="footer-main">
            <div className="footer-left">
                <img className='logo-img' src={logo} />
                <p>
                 Designed & Developed  using HTML, CSS, JavaScript, and React. 
                 Proudly crafted to showcase creativity, passion, and dedication towards web development.
                </p>


            </div>
            <div className="footer-right">
                <div className="subscribe-space">
                    <img src={user_icon}/>
                    <input placeholder='enter email' type='text' />
                </div>
               
             <button >Subscribe now</button>


            </div>

        </div>
        <hr className='hr-footer'/>
        <div className='footer-bottom'>
            <div>
                <p>  © 2025 - All rights reserved</p>

            </div>
            <div className='footer-icons'>
                <a
                    href="https://www.linkedin.com/in/nithyashree-balasubramaniyan-0b4033350/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaLinkedin  className='footer-icon' />
                </a>

      {/* GitHub */}
                <a
                    href="https://github.com/NithyashreeBalasubramaniyan/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaGithub className='footer-icon'   />
                </a>

      {/* Email */}
                    <a href="mailto:balanithyashree2004@gmail.com">
                        <MdEmail  className='footer-icon'  />
                    </a>
                    </div>
            <div className='footer-minis'>
                <p>Terms of service</p>
                <p className='footer-minis-sep'>|</p>
                <p>Policy</p>
                 <p className='footer-minis-sep'>|</p>
                <p>Contact with me</p>
            </div>
        </div>
        
    </div>
  )
}
