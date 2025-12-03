import React from 'react'

const footer = () => {
  return (
    <div className='mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between'>
      <h1 className='text-2xl font-bold'>Portofolio</h1>
      <div className='flex gap-7'>
        <a href="#beranda">Beranda</a>
        <a href="#tentang">Tentang</a>
        <a href="#proyek">Proyek</a>
      </div>
    </div>
  )
}

export default footer
