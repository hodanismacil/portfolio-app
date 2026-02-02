 import React from "react";
const Cards: React.FC = () => {
    return <div className="w-full">
        <div className="w-full flex justify-between px-30 py-6">
            <h1 className="text-2xl font-bold items-center cos">featured work </h1>
        </div>

        <div className="w-full  flex-col justify-between px-30">
        <div className="w-full flex gap-6 mt-6 bg-white rounded-lg border-b border-gray-600 ">
            <img src="https://media.istockphoto.com/id/1332536904/photo/medical-hud-interface-of-the-future-a-system-for-managing-medical-data-obtained-by-scanning.jpg?s=2048x2048&w=is&k=20&c=fev_mlai7JI0oRmTOG7fND5AdX9Ge90XlAU15r3Y4go="className="w-50" alt="" />
            <div className="flex flex-col gap-2 px-4">
                <h1 className="text-xl font-black">Designing Dashboard</h1>
                 <p className="flex gap-4">
                     <p className="bg-gray-900  text-white w-10 rounded-lg px-1 py-1">2020</p>
            <p className="text-gray-600  ">Dashboard</p>
                 </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa amet assumenda
                 hic ipsam quibusdam ea, eveniet harum libero quas eum sint .</p>


            </div>
        </div>
       
    
         <div className="w-full flex gap-6 mt-6 bg-white rounded-lg border-b border-gray-600 ">
            <img src="https://images.pexels.com/photos/34387168/pexels-photo-34387168.jpeg"className="w-50" alt="" />
            <div className="flex flex-col gap-2 px-4 mt-4">
                <h1 className="text-xl font-black">vibrant portraits of 2020</h1>
                 <p className="flex gap-4 mt-4">
                     <p className="bg-gray-900  text-white w-10 rounded-lg px-1 py-1">2020</p>
            <p className="text-gray-600  ">illustratoin</p>
                 </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa amet assumenda
                 hic ipsam quibusdam ea, eveniet harum libero quas eum sint .</p>


            </div>
        </div>
        <div className="w-full flex gap-6 mt-6 bg-white rounded-lg border-b border-gray-600 ">
            <img src="https://images.pexels.com/photos/13807424/pexels-photo-13807424.jpeg"className="w-50" alt="" />
            <div className="flex flex-col gap-2 px-4 mt-4">
                <h1 className="text-xl font-black">36 Days of malayalam type</h1>
                 <p className="flex gap-4 mt-4">
                     <p className="bg-gray-900  text-white w-10 rounded-lg px-1 py-1">2018</p>
            <p className="text-gray-600  ">Typography</p>
                 </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa amet assumenda
                 hic ipsam quibusdam ea, eveniet harum libero quas eum sint .</p>


            </div>
        </div>
        
        </div>
    </div>;
    
}




export default Cards;