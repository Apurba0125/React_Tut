import React from 'react'

import { Route, Routes } from 'react-router-dom'
import Header from './componants/Header'
import Footer from './componants/Footer'

import Home from './pages/Home'
import Componants from './pages/Componants'
import Routing from './pages/Routing'
import IE from './pages/IE'
import Javascriptxml from './pages/Javascriptxml'
const App = () => {
  return (
    // fragmantation
  //   <>
  // <div>
  //     <div></div>
  //     <div></div>
  //     <div></div>
  //     <div></div>
  //     <div></div>
  //   </div>
  //         <div></div>
  //   </>
        <div>

          <Header/>

          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Componants" element={<Componants/>}/>
            <Route path="/Routing" element={<Routing/>}/>
            <Route path="/IE" element={<IE/>}/>
            <Route path="/Javascriptxml" element={<Javascriptxml/>}/>

           
          </Routes>

          <Footer/>
    
         </div>
  
  )
}

export default App
