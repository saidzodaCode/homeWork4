import React from 'react'
import Group from '../../img/Group 42.png'
import Group2 from '../../img/Group 43.png'
import Group3 from '../../img/Group 7.png'
import Vec from '../../img/Vector (9).png'
import Gr from '../../img/Group 66.png'
import Gr2 from '../../img/Group 63.png'
import Gr3 from '../../img/Group 64.png'
import Gr4 from '../../img/Group 60.png'
import Gr5 from '../../img/Group 89.png'
import Ban from '../../img/Ban.png'
import Mat from '../../img/mat.png'
import Mat2 from '../../img/mat2.png'
import Mat3 from '../../img/mat3.png'
import Mat4 from '../../img/mat4.png'


import bit1 from '../../img/bit.png'
import bit2 from '../../img/bit2.png'
import bit3 from '../../img/bit3.png'
import bit4 from '../../img/bit4.png'


import tah1 from '../../img/tah.png'
import tah2 from '../../img/tah2.png'
import tah3 from '../../img/tah3.png'
import tah4 from '../../img/tah4.png'


import kr1 from '../../img/kr.png'
import kr2 from '../../img/kr2.png'
import kr3 from '../../img/kr3.png'
import kr4 from '../../img/kr4.png'


export default function Content() {

  return (
    <>

      <div className="flex items-center justify-between max-w-7xl mx-auto mt-5 px-4">
        <img src={Group} alt="Group" className="w-[100px] md:w-[130px]" />

        <nav className="hidden lg:flex items-center gap-10 text-[#707070]">
          <span className="text-[#707070]">От завода без посредников</span>
          <div className="flex gap-4 text-[#0A61DE]">
            <a href="#">Доставка</a>
            <a href="#">Оплата</a>
            <a href="#">Контакты</a>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={Vec} alt="Phone" className="w-4 md:w-auto" />
            <span className="font-bold text-xs md:text-base text-black whitespace-nowrap">8-800-550-01-09</span>
          </div>
          <img src={Gr} alt="Icon" className="hidden md:block" />
        </div>
      </div>

      <div className='bg-[#EDEDED] p-5 mt-5'>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:block">
            <img src={Gr2} alt="" className='w-[150px]' />
          </div>
          <div className='flex flex-1 md:mx-10'>
            <input type="text" placeholder='Поиск' className='bg-[#FFFFFF] border border-[#CCCCCC] focus:outline-none focus:ring-2 focus:ring-blue-500 w-full pl-4 py-2'/>
            <button className="bg-white border-y border-r border-[#CCCCCC] px-2">
                <img src={Gr3} alt="" className='w-[35px]'/>
            </button>
          </div>
          <div className="hidden md:block">
            <img src={Gr4} alt="" className='w-[80px]'/>
          </div>
        </div>
      </div>

      <div>
        <img src={Ban} alt="" className="w-full object-cover" />
      </div>


      <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center mt-10 mb-5'>
          <h1 className='text-xl md:text-4xl'>Теплоизоляция</h1>
          <button className='text-xs md:text-base text-white rounded-[5px] px-4 py-2 bg-[#167FFE]'>Смотреть все</button>
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10'>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={Mat} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит, 13.86м², 0.278м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={Mat2} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Фундамент 1185х585х50мм 7 плит, 4.85м², 0.242м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>3 150 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={Mat3} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Экструдированный пенополистирол Технониколь 1180х580х30мм
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>1 850 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={Mat4} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

        </div>
        <hr className='text-[#C7C7C7] mt-10 mb-10'></hr>
      </div>


      <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center mt-10 mb-5'>
          <h1 className='text-xl md:text-4xl'>Строительные блоки</h1>
          <button className='text-xs md:text-base text-white rounded-[5px] px-4 py-2 bg-[#167FFE]'>Смотреть все</button>
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10'>
          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={bit1} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит, 13.86м², 0.278м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={bit2} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Фундамент 1185х585х50мм 7 плит, 4.85м², 0.242м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>3 150 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={bit3} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Экструдированный пенополистирол Технониколь 1180х580х30мм
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>1 850 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={bit4} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

        </div>
        <hr className='text-[#C7C7C7] mt-10 mb-10'></hr>
      </div>



            <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center mt-10 mb-5'>
          <h1 className='text-xl md:text-4xl'>Листовые материалы</h1>
          <button className='text-xs md:text-base text-white rounded-[5px] px-4 py-2 bg-[#167FFE]'>Смотреть все</button>
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10'>
          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={tah1} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит, 13.86м², 0.278м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={tah2} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Фундамент 1185х585х50мм 7 плит, 4.85м², 0.242м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>3 150 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={tah3} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Экструдированный пенополистирол Технониколь 1180х580х30мм
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>1 850 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={tah4} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

        </div>
        <hr className='text-[#C7C7C7] mt-10 mb-10'></hr>
      </div>



            <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center mt-10 mb-5'>
          <h1 className='text-xl md:text-4xl'>Кровля и водосток</h1>
          <button className='text-xs md:text-base text-white rounded-[5px] px-4 py-2 bg-[#167FFE]'>Смотреть все</button>
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10'>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={kr1} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит, 13.86м², 0.278м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={kr2} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Фундамент 1185х585х50мм 7 плит, 4.85м², 0.242м³
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>3 150 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={kr3} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Экструдированный пенополистирол Технониколь 1180х580х30мм
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>1 850 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

          <div className='flex flex-col items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4'>
            <div className='mb-4 flex justify-center'>
              <img src={kr4} alt="" className='max-h-[150px] md:max-h-[300px] object-contain' />
            </div>
            <div className='flex justify-center items-center h-8 mb-2'>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#287FE8]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
              <span className='text-3xl md:text-[60px] leading-none text-[#C7C7C7]'>-</span>
            </div>
            <div className='text-center space-y-4'>
              <h2 className='text-sm md:text-lg font-medium leading-tight text-gray-800'>
                Пеноплекс Комфорт 1185х585х20мм 20 плит
              </h2>
              <p className='text-[#287fe8] text-xl md:text-3xl font-bold'>2 491 ₽/шт.</p>
              <img src={Gr5} alt="" className='w-full max-w-[200px] mx-auto mb-5' />
            </div>
          </div>

        </div>
        <hr className='text-[#C7C7C7] mt-10 mb-10'></hr>
      </div>



      <div className="flex justify-center">
        <button className='w-[180px] text-white rounded-[5px] p-2 bg-[#167FFE] mb-10'>Показать еще</button>
      </div>




      <footer className="bg-[#1E2126] mt-10 text-white py-12 px-8 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
            <img src={Group2} className="h-8 w-auto" />
            </div>
            
            <div className="space-y-2">
              <a href="tel:88005500109" className="block text-xl font-medium hover:text-blue-400 transition-colors">
                8-800-550-01-09
              </a>
              <a href="mailto:postav.irk@mail.ru" className="block text-gray-400 hover:text-white transition-colors">
                postav.irk@mail.ru
              </a>
            </div>

            <div className="pt-2">
              <img src={Group3} alt="Social Media" className=" w-[150px]" />
            </div>

            <p className="text-gray-500 text-sm pt-4">
              © 2023 все права защищены
            </p>
          </div>

          <div className="md:border-l md:border-gray-700 md:pl-12">
            <h3 className="text-lg font-semibold mb-6">Информация</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Оплата</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Доставка</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Политика обработки персональных данных</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Согласие на обработку персональных данных</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-6">Центральный офис и склад</h3>
            
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">📍</span>
                <p>г. Иркутск ул. Ракитная стр 4 корп 11</p>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-blue-500">📞</span>
                <p>8-800-550-01-09</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">🕒</span>
                <div>
                  <p>Режим работы: Пн-Пт с 9:00 до 18:00,</p>
                  <p>Сб с 9:00 до 14:00</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-500">🏢</span>
                <a className="hover:text-white transition-colors ">
                  Региональные склады
                </a>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </>
  )
}