import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="relative flex items-center justify-between h-[60px] lg:h-[5.2vw] py-4 lg:pt-[2.08vw] lg:pb-[1.35vw] px-[5%] lg:px-[6.5%] bg-white">
        <div className="flex items-center gap-2 lg:gap-[0.5vw] text-black">
          <Image src="/logo.png" alt="Logoipsum" width={48} height={48} className="w-[28px] h-[28px] lg:w-[2.2vw] lg:h-[2.2vw]" />
          <span className="font-['Arial'] text-[18px] lg:text-[1.2vw] font-bold">logoipsum</span>
        </div>

        <nav className="hidden lg:absolute lg:left-1/2 lg:-translate-x-[0%] lg:flex gap-[1.8vw]">
          <a href="#" className="font-[var(--font-jost)] text-[0.94vw] font-normal tracking-[0.047vw] text-black uppercase no-underline transition-opacity hover:opacity-70">HOME</a>
          <a href="#" className="font-[var(--font-jost)] text-[0.94vw] font-normal tracking-[0.047vw] text-black uppercase no-underline transition-opacity hover:opacity-70">ABOUT</a>
          <a href="#" className="font-[var(--font-jost)] text-[0.94vw] font-normal tracking-[0.047vw] text-black uppercase no-underline transition-opacity hover:opacity-70">CONTACT</a>
          <a href="#" className="font-[var(--font-jost)] text-[0.94vw] font-normal tracking-[0.047vw] text-black uppercase no-underline transition-opacity hover:opacity-70">BLOG</a>
        </nav>

        <div className="flex items-center gap-6 lg:gap-4">
          <svg className="w-[24px] h-[24px] lg:w-[1.8vw] lg:h-[1.8vw] cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 6h15l-1.5 9h-12L6 6zm0 0L4 3H2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
          </svg>
          {/* Hamburger Menu - Mobile Only */}
          <svg className="w-[26px] h-[26px] cursor-pointer lg:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] lg:h-[70vh] overflow-hidden">
        <Image
          src="/hero 2.jpeg"
          alt="Hero"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center center' }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4" style={{ gap: 'clamp(1.5rem, 3vw, 2.5vw)' }}>
          <div className="flex flex-col items-center">
            <h1 className="font-[var(--font-jost)] font-medium tracking-[0px] text-white text-center uppercase" style={{ fontSize: 'clamp(40px, 8vw, 100px)', lineHeight: 'clamp(48px, 9vw, 120px)' }}>I AM 100 PX</h1>
            <p className="font-[var(--font-jost)] font-medium text-white text-center uppercase" style={{ fontSize: 'clamp(12px, 2vw, 27px)', lineHeight: 'clamp(16px, 2.5vw, 35px)', letterSpacing: 'clamp(0.5px, 0.1vw, 1.7px)', marginTop: 'clamp(-4px, -0.5vw, -10px)' }}>MAKE SURE WE LOOK THE SAME</p>
          </div>
          <button className="font-[var(--font-jost)] bg-transparent border border-white text-white font-medium uppercase cursor-pointer transition-colors hover:bg-white hover:text-black" style={{ fontSize: 'clamp(12px, 1.5vw, 20px)', lineHeight: 'clamp(16px, 2vw, 29px)', letterSpacing: 'clamp(0.5px, 0.08vw, 1.5px)', padding: 'clamp(10px, 1vw, 15px) clamp(24px, 2.5vw, 40px)' }}>SHOP NOW</button>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-8 lg:py-[3.125vw] px-[5%] lg:px-[8.5%]">
        <h2 className="font-[var(--font-jost)] text-[16px] lg:text-[2.08vw] font-medium leading-[24px] lg:leading-[3vw] tracking-normal lg:tracking-[-0.04vw] text-black text-center mb-6 lg:mb-[2.08vw]">I am 30 PX, make sure I look the same</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[1vw]">
          <Image
            src="/image 1.webp"
            alt="Couple in autumn"
            width={450}
            height={400}
            className="w-full h-[350px] lg:h-[550px] object-cover"
          />
          <Image
            src="/image2.jpg"
            alt="Man with phone"
            width={450}
            height={400}
            className="w-full h-[350px] lg:h-[550px] object-cover object-top"
          />
        </div>
      </section>

      {/* Collection Section */}
      <section className="py-10 lg:py-[60px] px-[5%] lg:px-[8.5%]">
        <div className="text-center mb-6 lg:mb-10">
          <span className="font-[var(--font-jost)] text-[14px] lg:text-[1.04vw] leading-[20px] lg:leading-[1.5vw] font-medium tracking-[1px] lg:tracking-[0.078vw] text-black uppercase">THIS IS THE COLLECTION</span>
        </div>
        <div className="flex overflow-x-auto gap-4 lg:grid lg:grid-cols-4 lg:gap-[1vw] mb-6 lg:mb-10 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {/* Left spacer for mobile padding */}
          <div className="min-w-[5%] lg:hidden flex-shrink-0"></div>
          <Image
            src="/pexels-danikprihodko-10767063.jpg"
            alt="Collection 1"
            width={240}
            height={280}
            className="min-w-[75vw] lg:min-w-0 w-[75vw] lg:w-full h-[220px] lg:h-[280px] object-cover flex-shrink-0 lg:flex-shrink"
          />
          <Image
            src="/pexels-cottonbro-6141242.jpg"
            alt="Collection 2"
            width={240}
            height={280}
            className="min-w-[75vw] lg:min-w-0 w-[75vw] lg:w-full h-[220px] lg:h-[280px] object-cover flex-shrink-0 lg:flex-shrink"
          />
          <Image
            src="/pexels-alessio-cesario-975080-1906818.jpg"
            alt="Collection 3"
            width={240}
            height={280}
            className="min-w-[75vw] lg:min-w-0 w-[75vw] lg:w-full h-[220px] lg:h-[280px] object-cover flex-shrink-0 lg:flex-shrink"
          />
          <Image
            src="/pexels-biasousa-2181872.jpg"
            alt="Collection 4"
            width={240}
            height={280}
            className="min-w-[75vw] lg:min-w-0 w-[75vw] lg:w-full h-[220px] lg:h-[280px] object-cover flex-shrink-0 lg:flex-shrink"
          />
          {/* Right spacer for mobile padding */}
          <div className="min-w-[5%] lg:hidden flex-shrink-0"></div>
        </div>
        <button className="block w-fit mx-auto font-[var(--font-jost)] px-8 lg:px-[2vw] py-3 lg:py-[0.8vw] bg-transparent border border-black text-black text-[14px] lg:text-[0.83vw] font-medium tracking-[1px] lg:tracking-[0.05vw] cursor-pointer transition-colors hover:bg-black hover:text-white">See the collection</button>
      </section>

      {/* Footer */}
      <footer className="py-10 lg:py-[60px] px-[5%] lg:px-[8.5%] bg-[#FAFAFA]">
        <div className="flex flex-col items-center lg:flex-row lg:justify-between max-w-full lg:max-w-[85%] mx-auto gap-8 lg:gap-0">
          <div className="flex items-center lg:items-start gap-3 font-semibold text-[18px] lg:mr-24">
            <Image src="/logo.png" alt="Logoipsum" width={30} height={30} />
            <span className="font-['Arial'] font-bold">logoipsum</span>
          </div>

          {/* Mobile: simplified centered links with dividers, Desktop: full columns */}
          <div className="flex flex-col items-center w-full lg:hidden">
            <span className="text-[14px] font-medium text-black py-3">Something</span>
            <div className="w-full h-[1px] bg-[#e5e5e5]"></div>
            <span className="text-[14px] font-medium text-black py-3">Something</span>
            <div className="w-full h-[1px] bg-[#e5e5e5]"></div>
            <span className="text-[14px] font-medium text-black py-3">Something</span>
            <div className="w-full h-[1px] bg-[#e5e5e5]"></div>
          </div>

          {/* Desktop columns */}
          <div className="hidden lg:block">
            <h4 className="text-[12px] font-semibold mb-4 text-black">Something</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <h4 className="text-[12px] font-semibold mb-4 text-black">Something</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <h4 className="text-[12px] font-semibold mb-4 text-black">Something</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <h4 className="text-[12px] font-semibold mb-4 text-black">Something</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
              <li className="text-[11px] text-[#666666] cursor-pointer hover:text-black transition-colors">Lorem Ipsum</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
