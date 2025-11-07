import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='pt-8 text-2xl text-center border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='flex flex-col gap-16 my-10 md:flex-row'>
      <img
  className="w-full max-w-[250px] h-[320px] object-cover object-top rounded-2xl shadow-md hover:shadow-xl transition-all duration-500"
  src="/public/logo.png"
  alt="UNESA"
/>

        <div className="max-w-4xl px-6 mx-auto mt-10 text-lg leading-relaxed text-center text-gray-600 space-y-4">
        <p>
          Web ini dibuat untuk memfasilitasi kebutuhan sport wear Fakultas FIKK
          Universitas Negeri Surabaya. Kami berafiliasi dengan brand sport wear
          lokal untuk memenuhi kebutuhan olahraga mulai dari sepatu, pakaian, dan
          perlengkapan lainnya yang mendukung aktivitas fisik mahasiswa,
          masyarakat, dan civitas akademika FIKK.
        </p>

        <p>
          Website e-commerce ini dikembangkan oleh tim mahasiswa yang memiliki
          tujuan untuk menyediakan kebutuhan olahraga bagi sivitas akademika
          universitas. Kami ingin menghadirkan pengalaman berbelanja yang mudah
          dan modern, langsung dari kampus.
        </p>

        <p>
          Dengan berfokus pada produk dari brand-brand lokal, kami tidak hanya
          membantu pengguna mendapatkan perlengkapan olahraga berkualitas,
          tetapi juga turut memajukan industri kreatif dalam negeri.
        </p>

        <p>
          Kami percaya bahwa olahraga bukan hanya soal aktivitas fisik,
          melainkan juga gaya hidup dan ekspresi diri. Karena itu, kami
          menghadirkan sepatu, pakaian, dan aksesori olahraga yang nyaman,
          fungsional, dan stylish.
        </p>

        <p>
          Website ini dirancang dengan antarmuka yang bersahabat, cepat, dan
          mudah digunakan oleh semua kalangan, termasuk mahasiswa, dosen, dan
          masyarakat umum.
        </p>

        <p>
          Visi kami adalah menjadi platform e-commerce universitas pertama yang
          mampu menghubungkan dunia pendidikan dengan industri olahraga lokal
          secara berkelanjutan.
        </p>
      </div>
      </div>
      <div className='py-4 text-xl'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col mb-20 text-sm md:flex-row'>
        <div className='flex flex-col gap-5 px-10 py-8 border md:px-16 sm:py-20'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>At Trendify, quality comes first. Every product is carefully chosen and inspected to meet our high standards. Shop with confidence, knowing we ensure excellence in every detail.</p>
        </div>
        <div className='flex flex-col gap-5 px-10 py-8 border md:px-16 sm:py-20'>
          <b>Convenience</b>
          <p className='text-gray-600'>Trendify ensures a smooth shopping experience with easy browsing, fast shipping, simple returns, and multiple payment options. Your comfort and satisfaction are our priorities.</p>
        </div>
        <div className='flex flex-col gap-5 px-10 py-8 border md:px-16 sm:py-20'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>At Trendify, exceptional service is our promise. Our dedicated support team is here to assist you with any questions or concerns, ensuring a smooth and satisfying shopping experience.</p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
