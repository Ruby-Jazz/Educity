import React from 'react'
import './Programs.css'
import program1 from '../../assets/program-1.jpg'
import program2 from '../../assets/program-2.jpg'
import program3 from '../../assets/program-3.jpg'
import program1_icon from '../../assets/program-1-icon.jpg'
import program2_icon from '../../assets/program-2-icon.jpg'
import program3_icon from '../../assets/program-3-icon.jpg'
const Programs = () => {
  return (
    <div className='programs'>
        <div className="program"><img src={program1} alt="" />
        <div className="caption"><img src={program1_icon} alt="" /><p>Graduation Degree</p></div>
        </div>
        <div className="program"><img src={program2} alt="" />
        <div className="caption"><img src={program2_icon} alt="" /><p>Masters Degree</p></div>
        </div>
        <div className="program"><img src={program3} alt="" />
        <div className="caption"><img src={program3_icon} alt="" /><p>Post Graduation</p></div>
        </div>

    </div>
  )
}

export default Programs