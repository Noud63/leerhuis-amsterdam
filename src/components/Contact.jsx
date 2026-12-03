import React from "react";
import { Link } from "react-router-dom";
import Map from "./Map";
import { useLocation } from "react-router-dom";
import BackButton from "./BackButton";

const Contact = () => {

     const url = useLocation().pathname;
     
  return (
    <div className="w-full h-auto flex flex-col px-8 text-black max-xxsm:px-2">
      <div className="w-full flex gap-2 mb-6 border-b border-black pb-2 pt-10 max-xxsm:pt-8">
        <span className="text-[20px] font-semibold pt-1 text-black">
          # Contact
        </span>
      </div>

      <div className="contact_info w-full flex flex-row px-8 pb-20 pt-12 bg-gradient-to-t from-stone-100 via-white to-white border-b border-stone-400 rounded-xl mb-10 max-xxl:flex-col max-xxsm:px-4 max-xxsm:pt-6">
        <div className="flex flex-col w-2/3 max-xxl:w-full">
          <div className="flex flex-col text-base mb-4 gap-1">
            <span className="text-lg font-semibold mb-2 border-b border-black max-w-[600px] max-xxl:max-w-full">
              Het Leerhuis is gevestigd in de Muiderkerk:
            </span>

            <span>Leerhuis Amsterdam</span>
            <span>Linnaeusstraat 37</span>
            <span>1093EG Amsterdam</span>
          </div>

          <div className="flex flex-col mt-8 gap-2 max-xxl:mb-8">
            <span className="text-lg font-semibold border-b border-black max-w-[600px] max-xxl:max-w-full">
              Heeft u vragen, zijn dingen niet helemaal duidelijk of heeft u een
              voorstel?
              
            </span>
            <div className="flex flex-col gap-1 mt-2 ">
             <span className="">Bel naar: 06 10325127</span>
            <span className="">Mail naar: leerhuisamsterdam@gmail.com</span>
            <span className="mb-2">Of klik op onderstaande knop:</span>
            </div>
           
            <Link to="/contactform" className="mt-2">
              <button
                type="button"
                className="btn w-[150px] rounded-full justify-center items-center text-white border-2 bg-gradient-to-r from-red-950 via-yellow-700 to-red-950 gap-2 pb-1 leading-8 pt-1 tracking-wider text-md font-semibold"
              >
                Mail ons
              </button>
            </Link>
          </div>
        </div>

        <div className="map_box h-[440px] w-1/2 bg-white max-xxl:w-full z-10">
          <Map />
          <div className="w-full flex justify-start text-white p-2 bg-gradient-to-r from-red-950 via-yellow-800 to-red-950 ">
            * Locatie Leerhuis Amsterdam
          </div>
        </div>
      </div>
      <BackButton url={url} />
    </div>
  );
};

export default Contact;
