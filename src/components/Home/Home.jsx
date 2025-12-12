import React from 'react'
import boy from "../../assets/avataaars.svg"

export default function () {
 return (
    <>
    <div className='home d-flex flex-column justify-content-center align-items-center '>
      <img src={boy} width={"250px"} alt="Boy_Image" />
      <h1 className='text-uppercase pt-5 fw-bolder text-white'>Mustafa Adel</h1>
    <div>
      <span className='icon-style'>
        <i className="fa-solid fa-star text-white" />
      </span>
    </div>
    <p className='text-white pt-2'>Software Engineer - Web Designer - Back-end Developer</p>
    </div>
    </>
  )
}
