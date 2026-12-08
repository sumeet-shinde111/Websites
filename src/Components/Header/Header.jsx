import {Link} from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import logo from '../../../public/images/logo/White-logo.webp';
import "./Header.css";

const links = [
  {
    name:"Home",
    href:"home",
    className:"homeLink"
  },
  {
    name:"Work",
    href:"work",
    className:"workLink"
  },
  {
    name:"Services",
    href:"services",
    className:"servicesLink"
  },
  {
    name:"About us",
    href:"about_us",
    className:"aboutUsLink"
  },
  {
    name:"Contact Us",
    href:"contact",
    className:"contactLink"
  },
]

export const Header = ()=>{
    return(
       
            <div className="headerContainer">
                <div className = "logoContainer">
                    <Link to={"/"} className="logo">
                        <img src={logo} alt='Logo' className='logoImage'></img>
                    </Link>
                </div>
                
                <nav className='linkContainer'>
                  {
                    links.map((value,index)=>{
                      return(
                        //used to scroll without using useEffect or useLocation hook just like javascript
                        <HashLink smooth to ={`/#${value.href}`} className={`link ${value.className}`} key = {index}>{value.name} </HashLink>
                      )
                    })
                  }
                </nav> 
                
            </div>
          
    ) 
}


