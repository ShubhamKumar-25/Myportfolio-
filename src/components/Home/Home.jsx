
// import React from 'react'
// import './Home.css'
// import man from "../../assets/man.webp"
// import TypingEffect from "react-typing-effect"

// const Home = () => {
//   return (
//     <div id='home'>
//       <div className='lefthome'>
//         <div className="homedetails">
//           <div className="line1">I'AM</div>
//           <div className="line2">SHUBHAM KUMAR</div>
//           <div className="line3">
//             <TypingEffect
//             text={["WEB DEVELOPER", "SOFTWARE DEVELOPER", "EDITOR"]}
//             speed={100}
//             eraseSpeed={50}
//             eraseDelay={1000}
//             typingDelay={500}
//             cursor='|'
//             />
//           </div>
//         </div>
//       </div>

//       <div className='righthome'>
//         <img src={man} alt="Portfolio" />
//       </div>
//     </div>
//   )
// }

// export default Home
















import React from "react";
import "./Home.css";
import man from "../../assets/man.webp";
import { TypeAnimation } from "react-type-animation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Home = () => {

useGSAP(() => {
  let t2 = gsap.timeline();
  t2.from(".line1", {
    y: 80,
    duration: 1,
    opacity: 0,  
  })
  t2.from(".line2", {
    y: 80,
    duration: 1,
    opacity: 0,
  })
  t2.from(".line3", {
    y: 80,
    duration: 1,
    opacity: 0,
  })
  gsap.from(".righthome img", {
    x: 200,
    duration: 1,
    opacity: 0,
  })
})


  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">SHUBHAM KUMAR</div>
          <div className="line3">
            <TypeAnimation
              sequence={[
                "WEB DEVELOPER", 1000,
                "SOFTWARE DEVELOPER", 1000,
                "EDITOR", 1000,
              ]}
              speed={50}
              repeat={Infinity}
              style={{ color: "#42AED9", fontWeight: "bold", fontSize: "1.2em" }}
            />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>

      <div className="righthome">
        <img src={man} alt="Portfolio" />
      </div>
    </div>
  );
};

export default Home;

