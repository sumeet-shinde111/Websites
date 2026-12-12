import {useLayoutEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import workList from "../Work/workList.js";

export const WorkInfo = ({ project }) => {
    return (
        <>
            <div className="container" id="workDetail">
                <div className="innerContainer workDetailContainer brandCover" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(${project.images[1]})` }}>
                    <div className="workDetail-hero">
                        <h1 className="projectName">{project.name}</h1>
                        <div className="intro">{project.intro}</div>
                    </div>

                </div>
            </div>
            <WorInfoContent project={project} />
        </>
    )
}

export const Content = ({ counter, counterHeading, sectionHeading, brief }) => {
    return (
        <>
            <div className='briefContainer'>
                <div className="briefContainer-inner">
                    <div className='overviewContainer'>
                        <span className="counter">( {counter} )</span>
                        <span className="overview">{counterHeading}</span>
                    </div>
                    <div className="brief">
                        <h2 className="sectionHeading">{sectionHeading} <span className='dot'>.</span></h2>
                        <div className="content">
                            {brief}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export const ImageSection = ({ src,name, id}) => {
    return (
        <div className='brandImage-container' key={id}>
            <img src={src} alt={name} className='brandImage' />
        </div>
    )
}

export const WorInfoContent = ({ project }) => {
    return (
        <>
            {
                project.counter.map((value, index) => {
                    return (
                        <div key={value.number}>
                            <Content key={index} counter={value.number} counterHeading={value.counterHeading} sectionHeading={value.sectionHeading} brief={value.brief} />
                            {
                                project.images[index] &&
                                (
                                    <ImageSection src = {project.images[index]}  name={project.name} id={project.id}/>
                                    // <div className='brandImage-container' key={index + 1}>
                                    //     <img src={project.images[index]} alt={project.name} className='brandImage' />
                                    // </div>
                                )
                            }
                        </div>
                    )
                })
            }

        </>
    )
}

const WorkDetail = () => {

    const { slug } = useParams();
    const project = workList.find((item) => item.slug === slug);

      useLayoutEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant", // Overrides CSS `scroll-behavior: smooth`
        });
    }, [slug]);

    if (project) {
        return <WorkInfo project={project} />
    } else {
        return (
            <div className="container">
                <h2>Project not found</h2>
                <Link to="/">Back to Work</Link>
            </div>
        );
    }
}

export default WorkDetail;