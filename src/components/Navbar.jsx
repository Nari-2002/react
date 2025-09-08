import React from 'react'
import "./Navbar.css";

function Navbar() {
  const toggleSidebar = () => {
    document.querySelector(".sidebar").classList.toggle("active");
  };

  return (
    <div className='d-flex flex-wrap justify-content-between align-items-center py-3 mb-4 border-bottom px-3 bg-secondary text-white'>
      <div>
        <h2>Nari</h2>
      </div>
      <div>
        <i className="bi bi-list fs-3 text-white" style={{cursor:"pointer"}} onClick={toggleSidebar}></i>
      </div>
      
      {/* Sidebar */}
      <div className='sidebar bg-dark text-white p-3'>
        <div className='d-flex justify-content-end'>
          <i className="bi bi-x fs-3" style={{cursor:"pointer"}} onClick={toggleSidebar}></i>
        </div>
        <ul className='list-unstyled'>
          <li className='mb-3'><a href='#' className='text-white text-decoration-none'>Home</a></li>
          <li className='mb-3'><a href='#' className='text-white text-decoration-none'>Movies</a></li>
          <li className='mb-3'><a href='#' className='text-white text-decoration-none'>About</a></li>
          <li className='mb-3'><a href='#' className='text-white text-decoration-none'>Contact</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
