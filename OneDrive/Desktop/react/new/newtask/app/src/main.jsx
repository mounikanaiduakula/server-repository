import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
 import App from './App.jsx'
 import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx';
import CustomCarousel from './components/Carousels.jsx';
import { CustomSpinner } from './components/CustomSpinner.jsx';
import DisplayProducts from './components/fetchProducts.jsx';
import Counter from './components/CounterApp.jsx';

// let content=true
// let content=false


//  {true?"content displayed":"no content is available"}
//  {/* {true && "contentdisplayed" } */}


createRoot(document.getElementById('root')).render(
 <>

  {/* <App/> */}
  <CustomNavbar/>
  <CustomCarousel/>
  {/* <CustomSpinner/> */}
  <DisplayProducts/>
  <Counter/>
  </>
)

