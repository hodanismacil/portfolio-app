import React from "react";

const Footer: React.FC = () => {


    return <div className="w-full  text-white py-10 px-30 flex flex-col gap-6">
        <h1 className="text-2xl font-bold">Let's work together</h1>
        <p className="text-gray-400">I'm always open to discussing product design work or partnerships.</p>
        <button className="bg-white text-gray-900 w-40 rounded-lg px-4 py-2 font-bold mt-4">Say Hello</button>


     <div className="w-full border-t border-gray-700 mt-10 pt-6 flex flex-col items-center">
        <div className="w-full mt-10  items-center flex gap-6">
            <i  className="fa-brands fa-facebook text-blue-600 text-2xl"></i>
            <i className="fa-brands fa-twitter text-blue-400 text-2xl mx-4"></i>
            <i className="fa-brands fa-linkedin text-blue-800 text-2xl"></i>
            <i className="fa-brands fa-instagram text-pink-600 text-2xl mx-4"></i>
        

        </div>
        <div className="w-full flex justify-between mt-6">
             <p className="text-gray-400">© 2024  hodan. All rights reserved.</p>
            <p className="text-gray-400">Designed by me</p>
           
     </div>




    </div>;

</div>;


};







export default Footer;