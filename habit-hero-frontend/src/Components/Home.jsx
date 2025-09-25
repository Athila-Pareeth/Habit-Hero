import React from 'react'
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Home() {
  return (
    
   <div className="row">
    <div className="col"  style={{ margin: "20px auto", textAlign: "center" }}><img src="https://miro.medium.com/v2/resize:fit:1400/1*-9z0pugthBcYQwGmk0nAUA.gif" alt="" width={600} height={400}/></div>
    <div className="col" style={{
    display: "flex",
    justifyContent: "center",  
    alignItems: "center",      
    textAlign: "center",
    height: "300px"  ,
    color:"black"          // set height for vertical centering
  }}>
     <p>
            <h1 style={{  fontFamily: "Bodoni Moda, serif", marginTop:"100px"}}>Habit Hero!</h1> <br />

         Welcome to Habit Hero! Building good habits is the key to achieving long-term success and personal growth. Every small step you take consistently matters — whether it’s waking up early, exercising, reading, or managing your time better. Habits shape your daily life and ultimately determine the future you create for yourself. Stay focused, stay disciplined, and remember that progress is not always visible immediately, but every effort counts. Celebrate your small wins, learn from setbacks, and keep moving forward. With patience, consistency, and determination, you can transform your routines into powerful habits that lead to a healthier, happier, and more productive life. Start today, track your progress, and watch yourself grow one habit at a time.  <br /><br /><Link to={'/Login'}><Button variant="outline-success">Let's started</Button></Link>

         
        </p> 
           
</div> 
   </div>
  )
}

export default Home