import React from 'react'
import './About.css'
import about_img from '../../assets/about-img.jpg'
import play_icon from '../../assets/play-icon.jpg'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt=""  className='about_img'/>
            <div className="material-symbols-outlined play_icon" onClick={ ()=> setPlayState(true)}>play_circle</div>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurting Tommorow's Leaders Today</h2>
            <p>
                Embark on a transformative educational  journey with our University's  comprehensive education program. Our cutting-edge is designed to empower students with the knowledge,skills and experience needed to excel in the dynamic field of education.
            </p>
            <p>
                With a focus on education,hands on learning and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms,schools and communities.
            </p>
            <p>
             Whether you aspire to become a teacher,administrator,counselor,or educational leader,our diverse range of programs offers the perfect pathway to achieve your goals and unlock your full potential in shaping the future of education.   
            </p>
        </div>

    </div>
  )
}

export default About