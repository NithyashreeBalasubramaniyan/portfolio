import React from 'react'
import theme_pattern from '/theme_pattern.svg'
import './Myservices.css'
import arrow from '/arrow_icon.svg'
export const Myservices = () => {
   const Myservices= [
  {
    "id": 1,
    "title": "Web Development",
    "description": "Building responsive, dynamic, and high-performance websites using modern technologies tailored to client needs."
  },
  {
    "id": 2,
    "title": "Problem Solving",
    "description": "Analyzing challenges and developing efficient, scalable solutions through logical thinking and innovative approaches."
  },
  {
    "id": 3,
    "title": "UI/UX Design",
    "description": "Designing intuitive and visually appealing user interfaces that enhance user experience and engagement."
  },
  {
    "id": 4,
    "title": "Frontend Development",
    "description": "Creating interactive, responsive, and optimized front-end interfaces using HTML, CSS, JavaScript, and modern frameworks."
  }
]

  return (
    <div id='myservices' className='myservice-block'>
        <div className='about-title-block'>
                <h1 className='about-title'>My Services</h1>
                <img className='about-theme' src={theme_pattern} />
        
        </div>
        <div className="myservices">
            {Myservices.map((service)=>{
                return(
                    <div className='service'>
                      <h3 className='service-no'>0{service.id}</h3>
                        <h3 className='service-title'>{service.title}</h3>
                        <p>{service.description}</p>
                        <div className='read-div'>
                          <span>Read more </span>
                          <img src={arrow}/>
                          </div>
                        
                    </div>
                )

            })}
        </div>

    </div>
  )
}
