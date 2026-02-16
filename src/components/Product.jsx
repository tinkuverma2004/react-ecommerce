import React from 'react'



const Product = () => {
  return (

    <div>
      <div className='h-full w-full flex flex-wrap items-center justify-center align-center gap-10 py-10'>
        <div className="w-[260px] rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-90">
          <img className="w-[500px] h-[200px]" src="https://m.media-amazon.com/images/I/51sSJUx8mwL._SY879_.jpg" alt="Sunset in the mountains" />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">One life grafic hoddie</div>
            <p className="text-gray-700 text-base">
              Stay cozy with this stylish hoodie. Made from soft fleece, it offers warmth and comfort.
            </p>
            <p className='text-lg'>$230</p>
          </div>
        </div>


       



      </div>

    </div>
  )
}

export default Product