import {Link} from 'react-router-dom';
import "../Work/work.css";
import workList from "../Work/workList.js";
const Work = ()=>{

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
                                        <Link to={`/work/${value.slug}`}>
                                            <img src={value.src} alt={value.name} key={index} className="client"></img>
                                        </Link>
                                    </div>
                                    
                                    <Link to={`/work/${value.slug}`} className="clientName">{value.name}</Link>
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
