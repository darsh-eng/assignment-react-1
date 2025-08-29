import React, { useState } from 'react'
import img1 from "../../assets/poert1.png"
import img2 from "../../assets/port2.png"
import img3 from "../../assets/port3.png"

let imgArr = [img1,img2,img3,img1,img2,img3]
export default function Portfolio() {
  const [model, setmodel] = useState(false)
  const [currentImg, setCurrentImg] = useState(null)

  function toggleModel(e) {
    if(e.target.tagName !== "IMG") {
      setmodel(false);
    }
    
  }
  return (
    <>
    <div className='portfolio d-flex flex-column justify-content-center align-items-center '>
      <h1 className='text-uppercase pt-5 fw-bolder'>Portfolio Component</h1>
      <div>
        <span className='icon-style'>
          <i className="fa-solid fa-star" />
        </span>
      </div>
      <div className="container">
        <div className="row g-5 py-3">
          {imgArr.map((img, index) => (
            <div className="col-md-4" key={index}>
              <div className="box-img" onClick={() =>{setCurrentImg(img); setmodel(true)}}>
                <img className='rounded-3 '  src={img} width={"100%"} height={"100%"} alt="log-cabin_Image" />
                <div className="layer d-flex justify-content-center align-items-center"> <span><i className="fa-solid fa-plus text-white" /></span> </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    {model ? <div onClick={(e) => toggleModel(e)} className=' position-fixed bottom-0 end-0  top-0 start-0 d-flex justify-content-center align-items-center bg-opacity-50 bg-primary' >
          <img src={currentImg} width={"43%"} alt="" />
    </div> : ""}
    </>
  )
}
