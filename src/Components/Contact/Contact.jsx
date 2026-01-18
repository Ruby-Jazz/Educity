import React, { useState } from 'react'
import './Contact.css'
const Contact = () => {
    const [placeHolder,setplaceHolder] = useState({
        name:'Enter your name',
        number:'Enter your mobile number',
        message: 'Enter your message here'
    })

    const handleFocus = (feild) =>{
        setplaceHolder((prev) => ({...prev, [feild]: ''}))
    }
    const handleBlur = (feild,defaultText
    ) =>{
        setplaceHolder((prev) => ({...prev, [feild]: defaultText}))
    }

     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3a5e129f-c5a3-4c9f-ad3c-b3b8b4acac93");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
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
       <div className='contact-col'>
        <h3>Send us a message <div class='material-symbols-outlined img'>mark_email_unread</div></h3>
<p>
    Feel free to reach out through contact form or find our contact information below. Your feedback,Questions, and suggestions are very important to us as we try to provide expectional service to our university community.
</p>
<ul>
    <li><div class="material-symbols-outlined">
mail
</div>reubenprecious214@gmail.com  </li>
    <li> <div class="material-symbols-outlined">
phone
</div>090758010007 </li>
    <li>   <div class="material-symbols-outlined">
location_home
</div>57, Ettagbor road, Calabar, <br /> Cross River, Nigeria.
   </li>
</ul>
    </div>
    <div className="contact-col">
<form onSubmit={onSubmit}>
    <label htmlFor="">Your Name</label>
    <input type="text" name='name' placeholder={placeHolder.name}
    onFocus={() => handleFocus('name') }
    onBlur={() => handleBlur('name','Enter your name')} className='name-input'required />
    <label htmlFor="">Phone Number</label>
    <input type="tel" name='phone' placeholder={placeHolder.number}
    onFocus={() => handleFocus('number') }
    onBlur={() => handleBlur('number','Enter your mobile number')} required />
    <label htmlFor="">Write your message here</label>
    <textarea name="message" rows='6' placeholder={placeHolder.message}
    onFocus={() => handleFocus('message') }
    onBlur={() => handleBlur('message','Enter your message here')} required></textarea>
    <button type='submit' className="btn dark-btn">Submit Now <div className="material-symbols-outlined">arrow_right_alt</div></button>
</form>
<span>{result}</span>
      </div>
      
 </div>
  )
}

export default Contact