
import React, { useState } from 'react';
import { Search, CheckCircle, Menu, X, Star, Users, BookOpen, Linkedin, Mail, Phone, MapPin, ChevronRight, ArrowRight, ArrowUp } from 'lucide-react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const courses = [
    {
      title: "Design system with React programme",
      author: "Colt stelle",
      rating: 4.5,
      price: 20,
      classes: 12,
      students: 150,
      badge: true,
      img: "../public/courseone.png"
    },
    {
      title: "Design banner with Figma",
      author: "Colt stelle",
      rating: 5,
      price: 20,
      classes: 12,
      students: 130,
      badge: true,
      img: "../public/coursetwo.png"
    },
    {
      title: "We Launch Delia Webflow this Week!",
      author: "Colt stelle",
      rating: 5,
      price: 20,
      classes: 12, 
      students: 120,
      badge: true,
      img: "../public/coursethree.png"
    }
  ];

  const mentors = [
    { name: "Shoo Thar Mien", role: "Senior UX Designer", img: "../public/user1.png" },
    { name: "Shoo Thar Mien", role: "Senior UX Designer", img: "../public/user2.png" },
    { name: "Shoo Thar Mien", role: "Senior UX Designer", img: "../public/user3.png" },
  ];

  const testimonials = [
    { name: "Cody Fisher", role: "CEO, Parkview Int.Ltd", text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour", rating: 5 },
    { name: "Robert Fox", role: "CEO, Parkview Int.Ltd", text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour", rating: 5 },
    { name: "Leslie Alexander", role: "CEO, Parkview Int.Ltd", text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour", rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* === NAVBAR === */}
      <nav className="px-4 sm:px-8 shadow-sm lg:px-16 py-4 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <img src="../public/logo.svg" alt="" />
            <div className="hidden md:flex space-x-6 text-lg">
              {['Home', 'Courses', 'Mentor', 'Group', 'Testimonial', 'Docs'].map((item) => (
                <span key={item} href="#" className="text-gray-600 hover:text-black hover:cursor-pointer">{item}</span>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-3 mr-10">
            <div className="py-4 px-20 bg-[#6556FF] font-semibold rounded-full text-lg text-white hover:bg-[#6556FF26] hover:text-[#6556FF]">
              Sign In
            </div>
            <div className="py-4 px-20 text-[#6556FF] font-semibold rounded-full text-lg hover:bg-[#6556FF] hover:text-white bg-[#6556FF26]">
              Sign Up
            </div>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-2xl shadow-lg p-6 space-y-4">
            {['Home', 'Courses', 'Mentor', 'Group', 'Testimonial', 'Docs'].map((item) => (
              <a key={item} href="#" className="block text-gray-700 hover:text-indigo-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
                {item}
              </a>
            ))}
            <div className="flex gap-4">
              <div className="py-3 px-15 bg-[#6556FF] font-semibold rounded-full text-lg text-white hover:bg-[#6556FF26] hover:text-[#6556FF]">
                Sign In
              </div>
              <div className="py-3 px-15 text-[#6556FF] font-semibold rounded-full text-lg hover:bg-[#6556FF] hover:text-white bg-[#6556FF26]">
                Sign Up
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* === HERO === */}
      <section className="px-4 sm:px-8 lg:px-16 py-12 bg-slateGray">
        <div className="space-y-45 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-7 ml-4">
            <div className="flex items-center gap-2 text-[16px] text-green-500 font-bold">
              Get 30% off on first enroll
            </div>
            <h1 className="font-bold">
              <p className='font-bold text-[45px] text-gray-700'>Advance your <br /> engineering skills with us.</p>
            </h1>
            <p className="text-lg text-gray-600">
              Build skills with our courses and mentor from world-class companies.
            </p>
            <div className="flex items-center bg-white rounded-full shadow-xl max-w-[550px]">
              <input type="text" placeholder="search courses..." className=" pl-8 pr-20 py-6 lg:py-8 text-gray-400 placeholder:text-lg w-full outline-none" />
              <div className="bg-[#6556FF] text-white px-6 py-3 rounded-full">
                <Search className="h-14 w-20" size="28"/>
              </div>
            </div>
            <div className="flex items-center pt-10 lg:pt-4 justify-between p-4 gap-6 text-gray-700">
              <div className="flex gap-2">
                <img src="../public/check-circle.svg" alt="" />
                <p className='text-sm sm:text-lg font-normal text-black'>Flexible</p>
              </div>
              <div className="flex gap-2">
                <img src="../public/check-circle.svg" alt="" />
                <p className='text-sm sm:text-lg font-normal text-black'>Learning Path</p>
              </div>
              <div className="flex gap-2">
                <img src="../public/check-circle.svg" alt="" />
                <p className='text-sm sm:text-lg font-normal text-black'>Community</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl">
            {/* <div className="absolute -top-6 -right-6 w-80 h-96 bg-gradient-to-br from-indigo-200 to-blue-300 rounded-3xl opacity-70 -z-10"></div> */}
            <div className=" rounded-3xl z-10 shadow-xl p-2 w-full">
              <img src="../public/mahila.png" alt="Student" className="w-full h-[170%] " />
            </div>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      {/* === TRUSTED BY === */}
      <section className="py-14 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-black font-semibold text-2xl">Trusted by companies of all sizes</h2>
          <br />
          <div className="mt-8 flex flex-wrap justify-center items-center gap-10 sm:gap-16 opacity-70">
            <div>
              <img src="../public/fedex.svg" alt="" />
              <span>Flexible</span>
            </div>
            <div>
              <img src="../public/google.svg" alt="" />
              <span>Flexible</span>
            </div>
            <div>
              <img src="../public/hubspot.svg" alt="" />
              <span>Flexible</span>
            </div>
            <div>
              <img src="../public/airbnb.svg" alt="" />
              <span>Flexible</span>
            </div>
            <div>
              <img src="../public/microsoft.svg" alt="" />
              <span>Flexible</span>
            </div>
            <div>
              <img src="../public/walmart.svg" alt="" />
              <span>Flexible</span>
            </div>
          </div>
        </div>
      </section>
      <br />
      <hr />
      {/* === POPULAR COURSES === */}
      <section className="mt-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-black">Popular courses.</h2>
            <a class="text-[#6556FF] no-underline text-lg font-medium hover:tracking-widest duration-500" href="/E-learning">Explore courses&nbsp;&gt;&nbsp;</a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg">
                <div className="relative">
                  <img src={c.img} alt={c.title} className="w-full h-49 rounded-xl" />
                  {c.badge && (
                    <div class="absolute right-5 -bottom-3 bg-[#1A21BC] rounded-full py-2 px-8">
                      <h3>
                        <p class="text-white uppercase text-center text-sm font-medium">best</p>
                        <p class="text-white uppercase text-center font-medium text-sm">seller</p>
                      </h3>
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="font-bold text-gray-900 text-lg">{c.title}</h3>
                  <p className="text-sm text-gray-600">{c.author}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-gray-900">{c.rating}</span>
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className={`w-4 h-4 ${s < Math.floor(c.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-xl font-bold text-gray-900">${c.price}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 pt-3 border-t">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      <span>{c.classes} classes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-indigo-600" />
                      <span>{c.students} students</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === MEET MENTOR === */}
      <section className="mt-20 px-4 sm:px-8 lg:px-16 bg-[#D5EFFA] py-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet with our mentor.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {mentors.map((m, i) => (
              <div key={i} className="space-y-4">
                <div className="relative inline-block">
                  <img src={m.img} alt={m.name} className="w-60 h-60 rounded-full object-cover mx-auto" />
                  <a href="#" className="absolute bottom-20 right-10 p-2 rounded-full shadow-lg bg-white transition">
                    <img src="../public/linkedin.svg" alt="" />
                  </a>
                </div>
                <h3 className="font-bold text-gray-900">{m.name}</h3>
                <p className="text-sm text-gray-600">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="mt-20 px-4 sm:px-8 lg:px-16 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md">
                <p className="text-gray-600 text-sm mb-4">{t.text}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-600">{t.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6 gap-2">
            {[0, 1, 2].map((d) => (
              <div key={d} className={`w-2 h-2 rounded-full ${d === 1 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* === NEWSLETTER === */}
      <section className="mt-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto bg-gradient-to-r  from-indigo-600 to-blue-500 rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Newsletter.</h2>
          <p className="mb-8 text-indigo-100">Subscribe our newsletter for discounts, promo and many more.</p>
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-full p-1 flex items-center shadow-lg">
              <input type="email" placeholder="Enter your email address" className="flex-1 px-6 py-3 text-gray-500 outline-none rounded-full" />
              <div className="bg-[#6556FF] text-white px-6 py-3 rounded-full">
                Subscribe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="mt-20 bg-[#D5EFFA] py-12">
        <div className="px-4 sm:px-8 lg:px-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <img src="../public/logo.svg" alt="" />
              <div className="flex gap-4 mt-4 text-gray-600">
                <a href="#" className="hover:text-indigo-600"><Phone className="w-5 h-5" /></a>
                <a href="#" className="hover:text-indigo-600"><Mail className="w-5 h-5" /></a>
                <a href="#" className="hover:text-indigo-600"><MapPin className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4 ml-6">Links</h3>
              <ul className="space-y-2">
                {['Home', 'Courses', 'Mentor', 'Group', 'Testimonial', 'Docs'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-[#6556FF]">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4 ml-6">Other</h3>
              <ul className="space-y-2 text-gray-600">
                {['About Us', 'Our Team', 'career', 'Services', 'Contact'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-[#6556FF] ">{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="text-right text-gray-600">
              <p className="flex items-center justify-end gap-2"><MapPin className="w-4 h-4" /> 925 Filbert Street Pennsylvania 18072</p>
              <p className="mt-4"><Phone className="w-4 h-4 inline" /> +45 3411-4411</p>
              <p><Mail className="w-4 h-4 inline" /> info@gmail.com</p>
            </div>
          </div>

          <div className="mt-12 pt-8 text-center text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>©2025 Agency. All Rights Reserved by GetNextJsTemplates.com</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500">Privacy policy</a>
              <a href="#" className="text-gray-500">Terms & conditions</a>
              <a href="#" className="text-gray-500">Distributed by ThemeWagon</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}