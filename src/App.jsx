import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <body class="bg-black"> */}
      <div className='bg-black'>
        <nav class=" bg-slate-200 shadow-lg">
          <div class="w px-6 py-4 flex justify-between items-center">
            <h1 class="text-3xl font-bold">Delhi<span className=' text-red-600'>very</span></h1>
            <ul class="hidden md:flex gap-11  font-medium">
              <li><a href="#" class="hover:text-red-600  text-lg">Home</a></li>
              <li><a href="#" class="hover:text-red-600 text-lg">Services</a></li>
              <li><a href="#" class="hover:text-red-600 text-lg">About</a></li>
              <li><a href="#" class="hover:text-red-600 text-lg">Contact</a></li>
            </ul>
            <button class="md:hidden p-2 rounded bg-red-600 text-white text-lg">=</button>
          </div>
        </nav>

        <div className='bg-gray-700'>
          <marquee class="blink my-2 font-bold text-red-300" scrollamount="10">SERVICE UPDATES:*
            Please do not transfer money to payment links that are not shared from Delhivery's official
            accounts
            ** Delhivery does not require OTP or credentials for address confirmation for your delivery
            ** Our Customer Support team is reachable only from our website or app. Login with your phone
            number and raise your support request with us
          </marquee>
        </div>

        <div className='bg-[url(/img/book5.jpg)] w-full bg-no-repeat bg-cover lg:p-10'>
          <div className="' flex flex-col lg:flex-row py-10 gap-16 ">
            <div className="lg:w-2/3 flex flex-col justify-center px-8 ">
              <div className="mt-12 lg:p-12 ">
                <div className="text-5xl font-semibold ">
                  <p className='text-white'><span class="font-bold text-red-500"> Hassle-free</span> international shipping</p>
                </div>

                <p className=" text-xl text-slate-200 leading-2">
                  We offer door-to-door, port-to-port express and freight shipping services working directly with
                  global airlines and ocean liners.
                </p>

                <p className="text-xl text-slate-200 leading-2">
                  Our capabilities include an integrated network of express and freight solutions coupled with
                  supplementary solutions of tech-enabled tracking, an in-house regulatory team for proactive
                  clearance support, and a dedicated customer servicing team.
                </p>


                <p className="text-xl text-slate-200">
                  We are FedEx’s strategic partners in India for global express shipping services.
                </p>

                <div className="mt-8">
                  <button
                    className="bg-gray-900 text-white px-32 py-3 rounded hover:bg-red-600">
                    Contact Us > &gt;
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3 bg-gray-900 flex justify-center items-center mt-8 lg:mt-0 relative">
              <img
                className="w-full lg:w-full object-contain  absolute right-12 hidden lg:block"
                src="https://www.delhivery.com/_nuxt/img/xb.7fdd8e8.png" />
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto lg:my-5 px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-400 rounded-2xl shadow-lg p-6 text-center">
              <img className="w-16 mx-auto mb-4"
                src="https://cdn-icons-png.flaticon.com/512/7432/7432747.png"
                alt="Express Parcel" />
              <h3 className="text-xl font-semibold mb-2">Express Parcel</h3>
              <p>Delivering small parcels quickly across India with precision tracking and reliability.</p>
            </div>

            <div className="bg-gray-400 rounded-2xl shadow-lg p-6 text-center">
              <img className="w-16 mx-auto mb-4"
                src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" />
              <h3 className="text-xl font-semibold mb-2">Freight Services</h3>
              <p>Managing large cargo efficiently with optimized supply chain and transport routes.</p>
            </div>

            <div className="bg-gray-400 rounded-2xl shadow-lg p-6 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3181/3181386.png"
                alt="Warehousing"
                className="w-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Warehousing</h3>
              <p>Smart warehousing and inventory management solutions for growing businesses.</p>
            </div>
          </div>
        </div>

        <div className='bg-[url(/img/book17.jpg)] bg-no-repeat w-full bg-cover'>
          <div className=" bg-cover bg-center text-white lg:my-12 my-6">
            <div className=" mx-auto text-center py-28 px-4">
              <h2 className="text-6xl  font-bold mb-6">Powering Logistics Across India</h2>
              <p className="mb-6 text-xl">Fast. Reliable. Nationwide. From parcels to freight — we deliver it all.</p>
              <div className="bg-white rounded-full flex items-center justify-between p-2 shadow-lg max-w-md mx-auto">
                <input type="text" placeholder="Enter Tracking ID" className="flex px-4 py-2 rounded-full text-gray-900 " />
                <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700">
                  Track
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative my-12 text-white lg:p-12">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-black to-gray-600"></div>
          <div className="relative lg:p-12 p-6">
            <div className="mb-12">
              <p className=" text-2xl lg:text-3xl p-2">   
                <span className="font-bold text-white">Delhivery's data science capabilities</span>
                of Cross Border Services <br />
                that determine the most optimal path for your shipments
              </p>
            </div>
            <div
              className="flex flex-col lg:flex-row justify-between items-center gap-12 mt-8">
              <div 
                className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-sm text-center" >
                <img
                  src="https://www.delhivery.com/_nuxt/img/counter3.51103bd.png" 
                  alt=""
                  className="mx-auto mb-4 w-16"
                />
                <p className="text-5xl font-extrabold text-purple-700 mb-2">2.1Bn+</p>
                <p className="text-lg text-gray-400">Parcels shipped since inception</p>
              </div>

              <div
                className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-sm  text-center" >
                <img
                  src="https://www.delhivery.com/_nuxt/img/xp1.cb16012.png"
                  alt=""
                  className="mx-auto mb-4 w-16"
                />
                <p className="text-6xl font-extrabold text-purple-700 mb-2">30K+</p>
                <p className="text-lg text-gray-400">Businesses served</p>
              </div>


              <div
                className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-sm  text-center" >
                <img
                  src="https://www.delhivery.com/_nuxt/img/xp2.6d4ec4d.png"
                  alt=""
                  className="mx-auto mb-4 w-16" 
                />
                <p className="text-5xl font-extrabold text-purple-700 mb-2">18,600+</p>
                <p className="text-lg text-gray-400">Pin codes covered</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-400 p-6 lg:p-12">
          <div className="max-w-5xl mx-auto text-center ">
            <p className="text-3xl md:text-4xl leading text-gray-900">
              <span className="font-bold text-4xl">Drive efficiency</span> with scale to reach the <br class="hidden md:block" />
              remotest corners of India
            </p>
          </div>
          <div
            className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center lg:text-left">
            <div
              className="bg-gray-300 rounded-2xl shadow-lg p-8 " >
              <img
                src="https://www.delhivery.com/_nuxt/img/brand9.7788e82.png"
                alt="Faster shipping"
                className="w-20 mx-auto mb-4"
              />
              <p className="text-xl font-semibold mb-2">Faster shipping</p>
              <p className="text-gray-700 item-center">
                Reach your customers on industry-leading Turn Around Time across Air and Surface
                modes.
              </p>
            </div>

            <div
              className="bg-gray-300 rounded-2xl shadow-lg p-8" >
              <img
                src="https://www.delhivery.com/_nuxt/img/brand6.21da445.png"
                alt=""
                className="w-20 mx-auto mb-4"
              />
              <p className="text-xl font-semibold mb-2">Free early COD remittance</p>
              <p className="text-gray-700 items-center">
                Free up your working capital with next-day COD remittance at no additional charges.
              </p>
            </div>

            <div
              className="bg-gray-300 rounded-2xl shadow-lg p-8 ">
              <img
                src="https://www.delhivery.com/_nuxt/img/brand5.7e9785f.png"
                alt=""
                className="w-20 mx-auto mb-4"
              />
              <p className="text-xl font-semibold mb-2">Faster customer service</p>
              <p className="text-gray-700">
                Directly work with our dedicated service representatives to promptly resolve all your
                queries.
              </p>
            </div>

            <div
              className="bg-gray-300 rounded-2xl shadow-lg p-8" >
              <img
                src="https://www.delhivery.com/_nuxt/img/brand10.508bae2.png"
                alt=""
                className="w-20 mx-auto mb-4"
              />
              <p className="text-xl font-semibold mb-2">Value added services</p>
              <p className="text-gray-700 items-center">
                Verify returns at customer's doorstep and improve saleability for your products.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row  text-white  my-6">
          <div className="flex justify-center lg:w-5/12">
            <div className=" w-2/3 text-center lg:text-left">
              <p className="text-3xl font-semibold  text-center mt-7 leading-7"> 
                Segments<br /> we serve
              </p>
              <hr className="w-24 h-1.5 bg-red-600 border-0 mt-4 lg:ml-40 hidden lg:block"/>
            </div> 
          </div>
          <div className="flex lg:w-7/12 lg:justify-center p-5 my-3">
            <div className="flex flex-col md:flex-row lg:gap-32 ">
              <div>
                <div className=" lg:text-left ">
                  <img src="https://www.delhive ry.com/_nuxt/img/freight3.7b30436.png" alt="D2C brands" class="lg:mx-0" />
                  <p className="text-xl font-semibold lg:px-1">D2C brands</p>
                </div>

                <div className="py-8  lg:text-left my-4">
                  <img src="https://www.delhivery.com/_nuxt/img/segment1.41190a7.png" alt="Marketplaces" class="lg:mx-0" />
                  <p className="text-xl font-semibold ">Marketplaces</p>
                </div>

                <div className="lg:text-left py-2">
                  <img src="https://www.delhivery.com/_nuxt/img/social-sprite.5c46da9.png" alt="Social commerce" class=" lg:mx-0" />
                  <p className="text-xl font-semibold ">Social commerce</p>
                </div>
              </div>


              <div>
                <div className=" lg:text-left py-9 lg:py-1">
                  <img src="https://www.delhivery.com/_nuxt/img/suit2.c399c50.png" alt="SMEs" class=" lg:mx-0" />
                  <p className="text-xl font-semibold ">Small & medium enterprises</p>
                </div>

                <div className="py-4 lg:text-left lg:py-12">
                  <img src="https://www.delhivery.com/_nuxt/img/segment2.fefb3cf.png" alt="Banks" class=" lg:mx-0" />
                  <p className="text-xl font-semibold ">Banks & financial institutions</p>
                </div>

                <div className="py-8 lg:text-left lg:py-1">
                  <img src="https://www.delhivery.com/_nuxt/img/segment2.fefb3cf.png" alt="Personal Shipping" class=" lg:mx-0" />
                  <p className="text-xl font-semibold px-1">Personal Shipping</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-400">
          <div className="max-w-7xl mx-auto px-6 lg:py-16 text-gray-900">
            <div className="text-center lg:text-left">
              <p class="text-3xl lg:text-4xl">
                Grow your brand through our <br />
                <span className="font-bold text-2xl lg:text-3xl">technology driven</span> logistics platform
              </p>
              <hr className="w-24 h-1.5 bg-red-600 border-0 mt-4 mx-auto lg:mx-0" />
            </div>

            <div className="flex flex-col lg:flex-row gap-10 mt-12">
              <div className="flex-1  lg:text-left">
                <img className="w-20 mx-auto lg:mx-0 " src="https://www.delhivery.com/_nuxt/img/advantage5.1886851.png" alt="API Integration"></img>
                <p className="text-xl font-semibold lg:py-2">API integration</p>
                <p classNamen="text-lg mt-2">
                  Seamlessly integrate your sales channels (like Website, Marketplaces)
                  with our built-in integrations.
                </p>
              </div>


              <div className="flex-1 lg:text-left">
                <img className="w-20 mx-auto lg:mx-0 " src="https://www.delhivery.com/_nuxt/img/brand11.dc1ce5c.png" alt="RTO Predictor"></img>
                <p className="text-xl font-semibold lg:py-1">RTO Predictor</p>
                <p className="text-lg ">
                  Over 2 Billion shipments have trained our Machine Learning algorithms to
                  call out potential RTOs.
                </p>
              </div>


              <div className="flex-1 lg:text-left">
                <img className="w-20 mx-auto lg:mx-0" src="https://www.delhivery.com/_nuxt/img/shipping1.9dd683e.png" alt="Address validation"></img>
                <p className="text-xl font-semibold lg:py-2">Address validation</p>
                <p className="text-lg ">
                  Increase deliverability using our address intelligence products to validate
                  and standardise.
                </p>
              </div>


              <div className="flex-1 lg:text-left">
                <img className="w-20 mx-auto lg:mx-0 " src="https://www.delhivery.com/_nuxt/img/brand12.505ea9f.png" alt="Non Delivery Management"></img>
                <p className="text-xl font-semibold ">Non Delivery Management</p>
                <p className="text-lg ">
                  Reduce Return-To-Origin using our WhatsApp communication services and
                  business intelligence product suite.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="flex justify-center items-center">
            <div className="w-full max-w-6xl font-sans my-12 px-6">
              <p className="text-2xl md:text-3xl my-3 text-white">
                Explore other <span class="font-bold text-red-500">Services</span>
              </p>

              <div className="flex flex-col lg:flex-row gap-10 mt-10">
                <div className="flex-1 lg:text-left">
                  <img
                    className="w-full rounded-xl shadow-md"
                    src="https://www.delhivery.com/_nuxt/img/service-inner6.6e51fd6.png"
                    alt="Warehousing"
                  />
                  <p className="font-bold py-4 m-0 text-xl text-red-400">Warehousing</p>
                  <p className="font-semibold text-gray-400">
                    We store inventory across highly optimised locations across the country
                    to fulfil orders originating across both B2C and B2B channels of sale.
                  </p>
                </div>

                <div className="flex-1 lg:text-left">
                  <img
                    className="w-full rounded-xl shadow-md"
                    src="https://www.delhivery.com/_nuxt/img/service-inner4.65778e4.png"
                    alt="Cross Border"
                  />
                  <p className="font-bold py-4 m-0 text-xl text-red-400">Cross Border</p>
                  <p className="font-semibold text-gray-400 ">
                    Get door-to-door, port-to-port Express Parcel and Freight services from
                    India to 220+ countries. Our strategic partners include FedEx and Aramex.
                  </p>
                </div>

                <div className="flex-1 lg:text-left">
                  <img
                    className="w-full rounded-xl shadow-md"
                    src="https://www.delhivery.com/_nuxt/img/service-inner7.d7afae1.png"
                    alt="Data Intelligence"
                  />
                  <p className="font-bold py-4 m-0 text-xl text-red-400 ">Data Intelligence</p>
                  <p className="font-semibold text-gray-400 leading-5 ">
                    Power your business with India’s most accurate location intelligence stack.
                    Improve delivery success and gain deep insights about user generated
                    addresses and RTOs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full lg:flex-row flex-col lg:p-12 p-3">
          <div className=" lg:w-2/3">
            <div className="mt-12 lg:ml-32 max-w-md">
              <p className="text-3xl font-normal text-white">
                <span className="font-bold text-red-500">We are India's largest</span><br />
                Express Parcel player
              </p>
              <hr className="w-32 h-1.5 bg-red-600 border-0 mt-4 hidden lg:block rounded" />

              <p className="text-lg py-3 text-gray-500">
                Delhivery’s infrastructure and technology power our Express parcel service that
                caters to eCommerce marketplaces, D2C brands, omnichannel retailers, small and
                medium industries, large enterprises and consumers.
              </p>

              <p className="text-lg text-gray-500">
                With industry-leading TATs and service-level adherence, we ensure that your
                shipments reach more than 99.5% of India's population reliably and effectively.
              </p>
            </div>

            <div className="my-8 lg:ml-32">
              <button className="py-2 px-6 bg-gray-600 text-white rounded hover:bg-red-600">
                Contact Us &gt;
              </button>
            </div>
          </div>

          <div className=" lg:flex  bg-slate-400 ">
            <img
              className="w-full"
              src="https://www.delhivery.com/_nuxt/img/largest.f9cc278.png"
              alt="Delhivery Express Parcel"
            />
          </div>
        </div>

        <div className="p-7 bg-gray-700 text-gray-800 my-20">
          <div className="mb-8">
            <p className="text-3xl font-bold text-white">DELHI<span class="text-red-600">VERY</span></p>
            <p className='text-white'>ISO 9001:2015, ISO 27001:2013 Certified Company</p>
            <p className='text-white'>CIN: L63090DL2011PLC221234</p>
          </div>

          <div className="flex flex-col lg:flex-row justify-center px-8 gap-8">
            <div className="flex flex-wrap sm:flex-row w-full lg:w-1/3 gap-8 ">
              <div className="flex-1 text-white font-semibold  hover:text-purple-400">
                <p className="font-bold text-lg mb-2 text-red-600">SERVICES</p>
                <p>Express Parcel</p>
                <p>Warehousing</p>
                <p>Part Truckload</p>
                <p>Full Truckload</p>
                <p>Cross Border</p>
                <p>Data Intelligence</p>
                <p>Software Platform</p>
              </div>
              <div className="flex-1 text-white hover:text-purple-400">
                <p className="font-bold text-lg mb-2 text-red-600">SOLUTIONS</p>
                <p>D2C Brands</p>
                <p>Personal Courier</p>
                <p>B2B Enterprises</p>
              </div>  
            </div>

            <div className="flex flex-wrap sm:flex-row w-full lg:w-1/3 gap-8">
              <div className="flex-1 text-white hover:text-purple-400">
                <p className="font-bold text-lg mb-2 text-red-600">PARTNERS</p>
                <p>Franchise Opportunities</p>
                <p>Delivery Partner</p>
                <p>Fleet Owner</p>
              </div>
              <div className="flex-1 hover:text-purple-400 text-white">
                <p className="font-bold text-lg mb-2 text-red-600">COMPANY</p>
                <p>About Us</p>
                <p>Governance</p>
                <p>Investor Relations</p>
                <p>ODR Portal</p>
                 <p>Press Release</p>
                <p>Careers</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row w-full lg:w-1/3 gap-8">
              <div className="flex-1 hover:text-purple-400 text-white">
                <p className="font-bold text-lg mb-2 text-red-600">GET IN TOUCH</p>
                <p>Support</p>
                <p>Raise a Query</p>
                <p>Store Locator</p>
                <p>Rate Calculator</p>
              </div>
              <div className="flex-1 hover:text-purple-400 text-white">
                <p className="font-bold text-lg mb-2 text-red-600">POLICIES</p>
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
                <p>Cookie Policy</p>
                <p>Fraud Disclaimer</p>
                <p>ONDC Disclaimer</p>
              </div>
            </div>
          </div>
        </div>

       














































        {/* </body> */}
      </div>



    </>

  )
}

export default App
