import React from 'react'

const RecentPosts:React.FC = () => {
  return (
    <div className='w-full'>
        <div className='w-full flex justify-between px-30'>
            <button className='cursor-pointer'>Recent Posts</button>
            <button className='text-blue-400 cursor-pointer'> View all </button>
        </div>
       
      <div className='w-full flex  gap-6 mt-4 bg-blue-100 p-4 rounded-lg items-center justify-center'>
        <div className='flex items-center justify-center rounded-lg  gap-8 w-250 '>

        <div className='flex flex-col gap-2 items-center bg-white rounded-lg py-8 px-6 w-1/2 ' >
            <h2 className='font-semibold text-lg cursor-pointer hover:text-blue-400 '>making a design system from scratch</h2>
            
            <div className='flex gap-5 justify-between w-full'>
            <p className='text-sm text-gray-800 py-6 '>Posted on July 15, 2024</p>
            <p className='text-sm text-gray-800  py-6'>Design System</p>

              </div>
            <p className='text-sm text-gray-500  items-center px- py-5'> Lorem ipsum, dolor sit amet consectetur adipisicing elit. <br /> Nesciunt libero quisquam, officia porro vero asperiores <br />
               pariatur in impedit vel quibusdam, cumque, doloribus magnam dolorum. Atque voluptatem 
               magni doloribus alias accusamus?</p>

            
             
        </div>



        <div className='flex flex-col gap-2 items-center bg-white rounded-lg py-8 px-6 w-1/2' >
            <h2 className='font-semibold text-lg cursor-pointer hover:text-blue-400'>creating pixel perfect icons in Figma</h2>
              <div className='flex gap-5 justify-between w-full'>
            <p className='text-sm text-gray-800 py-6 '>Posted on July 15, 2024</p>
            <p className='text-sm text-gray-800  py-6'>figma Icon Design</p>

              </div>
            <p className='text-sm text-gray-500  py-4 px-4 items-center'> Lorem ipsum, dolor sit amet consectetur adipisicing elit. <br /> Nesciunt libero quisquam, officia porro vero asperiores <br />
               pariatur in impedit vel quibusdam, cumque, doloribus magnam dolorum. Atque voluptatem 
               magni doloribus alias accusamus?</p>
        </div>
        </div>

      </div>
    </ div>
  )
}

export default RecentPosts