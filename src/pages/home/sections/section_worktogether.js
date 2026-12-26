import React from 'react'
import useCaps from '../../../hooks/capabilities/useCaps'
import { toast } from '../../../utils/toast';
import { useEffect } from 'react';
import {Swiper ,SwiperSlide} from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

let ProjCaps_skeleton = ({}) => {
    return(
        <div className='projcaps-skeleton-card'>
            <div className='projcaps-skeleton'></div>
        </div>
    )
}


export default function Section_worktogether() {

  const { data ,loading ,error } = useCaps('')
    useEffect(() => {
      if (error) toast.networkError(error)
    }, [error])


  return (
    <div className='w-[100%] centerbox' style={{marginTop: '150px'}}>
        <div className='work-section animate-on-scroll container' data-animate='bottom'>
           <div className='p-4'>
                <div className='flex justify-between w-[100%]'>
                    <div className='text-neutral-700 border-2 items-center border-neutral-150 w-fit p-2 px-3 rounded-full flex gap-2' style={{backdropFilter: 'blur(5px)'}}>
                        <svg className='mt-[-1px]' id="Star" width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path opacity="0.4" fill-rule="evenodd" clip-rule="evenodd" d="M21.625 11.5156C17.265 10.3916 13.858 6.98456 12.734 2.62456L12.25 0.747559L11.766 2.62456C10.642 6.98456 7.23505 10.3916 2.87505 11.5156L0.998047 11.9996L2.87505 12.4846C7.23505 13.6086 10.642 17.0156 11.766 21.3746L12.25 23.2526L12.734 21.3746C13.858 17.0156 17.265 13.6086 21.625 12.4846L23.502 11.9996L21.625 11.5156Z" fill="#000000"></path>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M19.0009 7.747C19.0009 6.585 20.2749 5.248 21.4999 5.248C20.3209 5.248 19.0009 3.897 19.0009 2.75C19.0009 3.897 17.6929 5.248 16.5029 5.248C17.6479 5.248 19.0009 6.578 19.0009 7.747Z" fill="#000000"></path>
                        </svg>
                    <p className='mt-0.5'>فقط بگو چی نیاز داری؟؟؟</p>
                    </div>

                    <div className='flex gap-1'>
                        <button className='btn-slide work-slide projcap-prev'><i className='fa fa-angle-right'></i></button>
                        <button className='btn-slide work-slide projcap-next'><i className='fa fa-angle-left'></i></button>
                    </div>
                </div>
                <p className='font-secondary text-6xl work-opening mt-1'>!!!ANYTHING YOU NEED</p>
                <p className='mt-1'>
                    هر چیزی که نیاز داری رو میتونم از وبسایت و وب اپلیکیشن گرفته تااااا اتوماسیون و دسکتاپ اپ رو میتونم برات بسازم.
                </p>
            </div>

            {loading || error ? (
                <div className='flex gap-3 px-4 pb-4'>
                    <ProjCaps_skeleton></ProjCaps_skeleton>
                    <ProjCaps_skeleton></ProjCaps_skeleton>
                </div>
            ) : (
                <div className='w-[100%] px-4 pb-4'>
                    <Swiper
                        slidesPerView={2.5}
                        modules={[Navigation, Pagination]}
                        spaceBetween={10}
                        navigation={{
                        nextEl: ".projcap-next",
                        prevEl: ".projcap-prev",
                        }}
                        breakpoints={{
                        300: { slidesPerView: 1.05 },
                        900: { slidesPerView: 2.5},
                        }}
                        className='w-[100%] item-center'
                    >
                    {data.map((item) => {
                        return <SwiperSlide>
                            <div className='projcaps-card'>
                                <div className='flex gap-5 items-center'>
                                    <div className='iconbox pr-4' dangerouslySetInnerHTML={{
                                        __html: item.icon_svg
                                    }}>
                                    </div>
                                    <div>
                                        <h2 className='text-xl font-semibold'>{item.title}</h2>
                                        <p className='text-sm text-neutral-600'>{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    })}

                    </Swiper>
                </div>
            )}
        </div>
    </div>
  )
}
