import React from "react";
import "./home.css";
import logo from "../assets/logo-2.png"
const Home = () => {
  return (
    <main>
      <div className="warning_bar p-2.5 bg-amber-300 overflow-hidden whitespace-nowrap ">
        <h2 className="text-red-500 font-bold text-2xl animate-pulse text-center ">
          ⚠ NATIONAL DIGITAL SECURITY WARNING ⚠
        </h2>
        <div className="moving-text flex overflow-hidden whitespace-nowrap animate-marquee ">
          <div className="flex gap-32 pr-32">
      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>

      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>

      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>
    </div>
    <div className="flex gap-32">
      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>

      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>

      <h2 className="font-bold">
        This portal may monitor patriotic activity.
      </h2>
    </div>
          
        </div>
      </div>
      <div className="gov_header flex ">
        <img src={logo} alt=""  className="w-40"/>
        <h2>Ministry of Emotional Verification</h2>
      </div>
    </main>
  );
};

export default Home;
