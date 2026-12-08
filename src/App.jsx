import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { Header } from './Components/Header/Header';
import Hero  from './Components/Hero/Hero';
import "./App.css";
import "./index.css";
import Services from './Components/Services/Services';
import About from './Components/About/About';
import Statistics from './Components/Statistics/Statistics';
import Contact from './Components/Contact/Contact';
import Founder from './Components/Founder/Founder';
import Work from './Components/Work/Work';
import WorkDetail from "./Components/Work/WorkDetail";

function App() {

  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={
        <>
          <Hero />
          <About/>
          <Statistics/>
          <Services/>
          <Work/>
          <Founder/>
          <Contact/>
        </>
        }
      />
      <Route path="/work/:slug" element={<WorkDetail/>}/>
    </Routes>
    </BrowserRouter>

  )
}

// function App() {
//   return (
//     <BrowserRouter>
//       {/* Header stays visible on every page */}
//       <Header />

//       <Routes>
//         {/* Main Home Page with all your existing sections */}
//         <Route
//           path="/"
//           element={
//             <>
//               <Hero />
//               <About />
//               <Statistics />
//               <Services />
//               <Work />
//               <Founder />
//               <Contact />
//             </>
//           }
//         />

//         {/* Project Detail Page when clicking any workCard */}
//         <Route path="/work/:slug" element={<WorkDetail />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

export default App
