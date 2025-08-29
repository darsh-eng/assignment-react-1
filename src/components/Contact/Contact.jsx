import React from "react";
import Input from "../Contact/Input"; 

export default function Contact() {
  return (
    <>
      <div className="portfolio d-flex flex-column justify-content-center align-items-center">
        <h1 className="text-uppercase pt-5 fw-bolder">Contact Section</h1>
        <div>
          <span className="icon-style">
            <i className="fa-solid fa-star" />
          </span>
        </div>
      </div>

      <div className="container d-flex justify-content-center">
        <div className="w-50">
          <Input type={"text"} label={"User Name"} id={"name"} />
          <Input type={"text"} label={"User Age"} id={"age"} />
          <Input type={"email"} label={"User Email"} id={"email"} />
          <Input type={"password"} label={"User Password"} id={"password"} />
          <button className="btn btn-style mb-5">Send Message</button>
        </div>
      </div>
    </>
  );
}
