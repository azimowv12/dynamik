"use client";
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';



// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

export default function Swipper() {
  return (
    <div className="h-120 m-10  rounded-3xl overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300 shadow-lg flex items-center justify-center">
      <Swiper
        direction={'vertical'}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper w-full h-96"
      >
        <SwiperSlide>
          <img src="https://avatars.mds.yandex.net/i?id=979718f8f483830c4f9c5bd99e8ad4ca55c0ca01-16326803-images-thumbs&n=13" alt="" className="object-contain h-96 w-full rounded-xl" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://i.pinimg.com/originals/0f/58/1d/0f581d04dcb058b0e0251f9488149d2a.jpg" alt="" className="object-contain h-96 w-full rounded-xl" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
