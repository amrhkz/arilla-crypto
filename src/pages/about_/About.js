import {React,useEffect} from "exports"
import style from "./about.module.css"


function About() {

  useEffect(() => {
    alert("about rendered")
    
  }, []);

  return (
    <div>About</div>
  )
}

export default About