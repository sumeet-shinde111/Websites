import "../Work/work.css";
import Raya from "/images/Work/Raya.jpg";
import EliteClub from "/images/Work/EliteClub.jpg";
import LaRumba from "/images/Work/LaRumba.jpg";
import Padmanaman from "/images/Work/Padmanaman.jpg";
import Polaries from "/images/Work/Polaries.jpg";
import EaglePerch from "/images/Work/EaglePerch.jpg";
import Apex from "/images/Work/Apex.jpg";
import ToastyBite from "/images/Work/ToastyBite.jpg";
import Satyashiv from "/images/Work/Satyashiv.jpg";
const Work = ()=>{

    const workList = [
        {
            id:1,
            src:EliteClub,
            name:"Elite Club",
            subtext:"Luxury Salon VIP Membership",
           
        },
        {
            id:2,
            src:LaRumba,
            name:"La Rumba",
            subtext:"Luxury Night Club (Goa)",
            
        },
        {
            id:3,
            src:Padmanaman,
            name:"Padmanaman tiffins",
            subtext:"South Indian Café & Tiffins",
           
        },
         {
            id:4,
            src:Raya,
            name:"Raya Associates",
            subtext:"Architecture, Interior & Construction",
            
        },
        {
            id:5,
            src:Polaries,
            name:"Polaries Global Venture",
            subtext:"Real Estate & Construction",
            
        },
         {
            id:6,
            src:EaglePerch,
            name:"Eagle's Perch LLP",
            subtext:"Real Estate & Construction",
            
        },
          {
            id:7,
            src:Apex,
            name:"Apex International Traders",
            subtext:"Global Import & Export",
           
        },
          {
            id:8,
            src:ToastyBite,
           name:"Toasty Bite",
            subtext:"Quick-Service Café",
           
        },
        {
            id:9,
            src:Satyashiv,
            name:"Satyashiv Trading Classes",
            subtext:"Financial Market Education",
        },
    ]
    return(
        <>
            <div className="container" id="work">
                <div className="innerContainer workContainer">
                    <h2 className="workTitle"> Selected Work <span className="dot">.</span></h2>
                    <div className="workCardContainer">
                        {
                            workList.map((value,index)=>{
                                return(
                                <div className="workCard" key={index}>
                                    <div className="zoom-img">
                                        <img src={value.src} alt={value.name} key={index} className="client"></img>
                                    </div>
                                    <h2 className="clientName">{value.name}</h2>
                                    <div className="subText">
                                       {value.subtext}
                                    </div>
                                </div>
                                )
                            })
                        }
                        
                    </div>  
                </div>
            </div>
        
        </>
    )
}
export default Work;