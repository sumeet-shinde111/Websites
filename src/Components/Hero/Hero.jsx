import "./hero.css";



const Hero = ()=>{
  return(
    <>
      <div className="heroContainer page" id="home">
        <div className="leftSection">
            <h1 className="tagline">
            We see what other <span className="keywordHighlight">miss</span>
          </h1>
          <div className="subTagLine">We build bold brands, memorable campaigns and ideas that move people. From strategy to design, we help your business stand out.</div>
        
          <a href="#work" type="button" className="exploreWork">Explore Our Work</a>
        </div>
        
       
        </div>
    </>
    )
}
export default Hero;