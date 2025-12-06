import React from "react";
import logo from '../../../assets/logo.png'

const PofastLogo = () =>{
return(
    <div className="flex items-end">
        <img className="mb-1.5" src={logo} alt="logo" />
        <p className="text-3xl text-black -ml-3.5 font-extrabold">Profast</p>
    </div>
);
};

export default PofastLogo;