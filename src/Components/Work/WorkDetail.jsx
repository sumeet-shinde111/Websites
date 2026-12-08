import {useParams,Link} from 'react-router-dom';
import workList from  "../Work/workList.js";

const WorkDetail = ()=>{

    const {slug} = useParams(); 
    const project = workList.find((item)=> item.slug === slug);

    if(project){
        return(
            <>
                <div className="container" id="workDetail">
                    <div className="innerContainer workDetailContainer">
                        <h1>Hi its {slug}</h1>
                    </div>
                </div>

            </>
        )
    }else{
        return (
            <div className="container">
                <h2>Project not found</h2>
                <Link to="/">Back to Work</Link>
            </div>
        );
    }
}

export default WorkDetail;