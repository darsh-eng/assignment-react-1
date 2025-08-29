import React from 'react'

export default function Footer() {
  return (
    <>
      <footer className=" text-white pt-5 ">
      <div className="container-fluid px-5">
        <div className="row justify-content-between align-items-center text-center">
          <div className="col-md-4 my-5">
            <h3 className="fw-semibold">LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="col-md-4 my-5">
            <h3 className="fw-semibold pb-2">AROUND THE WEB</h3>
            <div className="d-flex justify-content-center gap-3">
              <span  className="btn btn-outline-light d-flex align-items-center justify-content-center btn-social rounded-circle">
                <i className="fab fa-facebook-f"></i>
              </span>
              <span  className="btn btn-outline-light d-flex align-items-center justify-content-center btn-social rounded-circle">
                <i className="fab fa-twitter"></i>
              </span>
              <span  className="btn btn-outline-light d-flex align-items-center justify-content-center btn-social rounded-circle">
                <i className="fab fa-linkedin-in"></i>
              </span>
              <span  className="btn btn-outline-light d-flex align-items-center justify-content-center btn-social rounded-circle">
                <i className="fas fa-globe"></i>
              </span>
            </div>
          </div>
          <div className="col-md-4 my-5">
            <h3 className="fw-semibold pb-2">ABOUT FREELANCER</h3>
            <p>
              Freelance is a free to use, licensed Bootstrap theme created by Route
            </p>
          </div>
        </div>
      </div>
      <div className="cpyright-style text-center py-3 mt-4">
        <p className="m-0">Copyright © Your Website 2021</p>
      </div>
    </footer>
    </>
  )
}

