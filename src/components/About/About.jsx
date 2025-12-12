import React from 'react'

export default function About() {
  return (
    <>
    <div className='about d-flex flex-column justify-content-center align-items-center '>
      <h1 className='text-uppercase pt-5 fw-bolder text-white'>About Component</h1>
      <div>
        <span className='icon-style'>
          <i className="fa-solid fa-star text-white" />
        </span>
      </div>
      <div className="container pt-3">
        <div className="row justify-content-center align-items-center">
          <div className="col-md-5">
            <p className='text-white'>Freelancer is a free bootstrap theme created by darsh. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
          <div className="col-md-5">
            <p className='text-white'>Freelancer is a free bootstrap theme created by darsh. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
