import React from 'react'

const ProdutCat = () => {
  return (
    <div>
    {/* Container das Categorias */}
        <div className="w-full flex justify-center py-6 px-4 bg-gray-100">
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
            {["Default", "Eletrónicos", "Moda", "Casa", "Lazer", "Outros"].map((cat, index) => (
              <button 
                key={index}
                className={`${
                  index === 0 ? "bg-[#FF7A7A]" : "bg-[#FF7A7A] opacity-90"
                } text-white min-w-[120px] px-7 py-3 rounded-full text-base font-medium cursor-pointer active:scale-95 transition-all hover:opacity-100 shadow-sm`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>


        <div className="w-full flex justify-center py-6 px-4 bg-aquamarine">

        </div>
      
      </div>
  )
}

export default ProdutCat