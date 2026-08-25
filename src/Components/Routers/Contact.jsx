import React, { useState } from 'react'
import { FaCircle, FaComment, FaMousePointer, FaRegComments, FaCommentDots, FaTelegramPlane, 
  FaVoicemail, FaPhone, FaLocationArrow, FaLinkedin, FaGithub, FaHandshake, FaArrowRight } from 'react-icons/fa'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Emailjs from '@emailjs/browser'
import { FaBoxOpen, FaEnvelope, FaHeadset, FaLink, FaLocationDot, FaRotateLeft, FaTag, FaTruck, FaUser } from 'react-icons/fa6'

const Contact = () => {

  const [formData, setFormData] = useState({
    name : "",
    email : "",
    subject : "",
    message : ""
  });

  const [loading , setLoading] = useState(false);
  const [status , setStatus] = useState("");

  const handleChange = (e) => {
    const {name , value} = e.target;
    setFormData((prev)=>({
      ...prev,
      [name] : value,
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    const templateForm = {
      name : formData.name,
      email : formData.email,
      subject : formData.subject,
      message : formData.message
    };

    Emailjs.send(
      "service_5i4sato",
      "template_bs8lbuq",
      templateForm,
      "cgVAnB9oeIOm7f6Dj"
    )
    .then(()=>{
      setStatus("success");

      setFormData({
        name : "",
        email : "",
        subject : "",
        message : "",
      });
    })
    .catch((error)=>{
      setStatus("error");
    })
    .finally(()=>{
      setLoading(false)
    })
  }

  return (
    <div className='bg-gray-100'>

      {/* Header */}
      <div className='py-6 sm:py-8 text-center bg-red-50 relative overflow-hidden'>

        <FaHeadset 
          size={140} 
          className='absolute left-[-30px] sm:left-10 top-12 text-red-200 rotate-12 opacity-60'
        />

        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold relative z-10'>
          Contact <span className='text-red-600'>Us</span>
        </h1>

        <p className='py-3 px-5 text-sm sm:text-base font-semibold relative z-10'>
          We're here to help! Have a question about your order.
          <br className='hidden sm:block' />
          product or delivery? Get in touch with us
        </p>

        <div className='flex justify-center gap-4 sm:gap-8 items-center py-3 relative z-10'>
          <hr className='w-12 sm:w-20 border-red-600' />
          <FaCircle size={12} className='text-red-600'/>
          <hr className='w-12 sm:w-20 border-red-600' />
        </div>

      </div>

      <br />

      {/* Main Section */}
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row justify-center items-stretch gap-6 lg:gap-8 px-4 sm:px-5'>

        {/* Left Section */}
        <div className='w-full lg:w-1/2'>

          <h1 className='text-xl sm:text-2xl font-bold'>
            We're Always Here To <span className='text-red-500'>Help</span>
          </h1>

          <p className='text-sm sm:text-base'>
            Reach out to us through any of these channels
          </p>

          <br />

          {/* Support Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-2 justify-center items-center gap-3'>

            {/* Order Support */}
            <div className='flex justify-start items-center gap-3 sm:gap-5 border-2 px-3 sm:px-4 py-4 border-gray-500 rounded-xl w-full min-h-[110px]'>
              
              <div className='shrink-0'>
                <FaBoxOpen size={45} className='text-red-600'/>
              </div>

              <div>
                <h1 className='text-lg sm:text-xl font-bold'>
                  Order Support
                </h1>
                <p className='text-xs sm:text-sm'>
                  Need help with your order status or tracking
                </p>
              </div>

            </div>

            {/* Customer Care */}
            <div className='flex justify-start items-center gap-3 sm:gap-5 border-2 px-3 sm:px-4 py-4 border-gray-500 rounded-xl w-full min-h-[110px]'>

              <div className='shrink-0'>
                <FaHeadset size={45} className='text-red-600'/>
              </div>

              <div>
                <h1 className='text-lg sm:text-xl font-bold'>
                  Customer Care
                </h1>
                <p className='text-xs sm:text-sm'>
                  Our support team is ready to assist you
                </p>
              </div>

            </div>

            {/* Return & Refund */}
            <div className='flex justify-start items-center gap-3 sm:gap-5 border-2 px-3 sm:px-4 py-4 border-gray-500 rounded-xl w-full min-h-[110px]'>

              <div className='shrink-0'>
                <FaRotateLeft size={45} className='text-red-600'/>
              </div>

              <div>
                <h1 className='text-lg sm:text-xl font-bold'>
                  Return & Refund
                </h1>
                <p className='text-xs sm:text-sm'>
                  Easy returns and refunds on eligible order
                </p>
              </div>

            </div>

            {/* Delivery Information */}
            <div className='flex justify-start items-center gap-3 sm:gap-5 border-2 px-3 sm:px-4 py-4 border-gray-500 rounded-xl w-full min-h-[110px]'>

              <div className='shrink-0'>
                <FaTruck size={45} className='text-red-600'/>
              </div>

              <div>
                <h1 className='text-lg sm:text-xl font-bold'>
                  Delivery Information
                </h1>
                <p className='text-xs sm:text-sm'>
                  Learn more about shipping delivery and timelines
                </p>
              </div>

            </div>

          </div>

          <br />

          {/* Contact Information */}
          <div className='border border-red-100 bg-red-50 rounded-xl px-4 sm:px-5 py-5'>

            <div>
              <h1 className='text-2xl sm:text-3xl text-red-500 font-bold'>
                Contact Information
              </h1>
            </div>

            <br />

            <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-5'>

              {/* Email */}
              <div className='flex items-center justify-start gap-4 w-full md:w-auto'>
                <div className='shrink-0'>
                  <FaEnvelope size={25}/>
                </div>

                <div>
                  <h1 className='text-lg sm:text-xl font-semibold'>
                    Email
                  </h1>
                  <p className='text-sm'>
                    support@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className='flex items-center justify-start gap-4 w-full md:w-auto'>
                <div className='shrink-0'>
                  <FaPhone size={25}/>
                </div>

                <div>
                  <h1 className='text-lg sm:text-xl font-semibold'>
                    Phone
                  </h1>
                  <p className='text-sm'>
                    +91 45200-00533
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className='flex items-center justify-start gap-4 w-full md:w-auto'>
                <div className='shrink-0'>
                  <FaLocationDot size={25}/>
                </div>

                <div>
                  <h1 className='text-lg sm:text-xl font-semibold'>
                    Location
                  </h1>
                  <p className='text-sm'>
                    Faridabad, Haryana IND
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>


        {/* Right Form Section */}
        <div className='border border-gray-800 w-full lg:w-1/2 h-auto items-center rounded-xl p-4 sm:p-6'>

          <div className='flex gap-5 items-center'>

            <div>
              <h1 className='text-xl sm:text-2xl font-bold'>
                Send Us a Message
              </h1>

              <p className='text-sm sm:text-base'>
                Fill out the form and we'll get back to you as soon as possible
              </p>
            </div>

          </div>

          <br />

          <div>

            <form onSubmit={handleSubmit}>

              {/* Name + Email */}
              <div className='flex flex-col md:flex-row gap-4 sm:gap-5'>

                <div className='relative w-full'>

                  <FaUser className='absolute left-2 top-5 text-gray-500'/>

                  <input
                    type="text"
                    placeholder='Your Name'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full border border-gray-500 rounded-md p-3 pl-8 outline-none focus:border-red-500'
                  />

                </div>

                <div className='relative w-full'>

                  <FaEnvelope className='absolute left-2 top-5 text-gray-500' />

                  <input
                    type="email"
                    placeholder='Your Email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full border border-gray-500 rounded-md p-3 pl-8 outline-none focus:border-red-500'
                  />

                </div>

              </div>

              <br />

              {/* Subject */}
              <div className='relative w-full'>

                <FaTag className='absolute left-2 top-5 text-gray-500'/>

                <input
                  type="text"
                  placeholder='Subject'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className='w-full border border-gray-500 rounded-md p-3 pl-7 outline-none focus:border-red-500'
                />

              </div>

              <br />

              {/* Message */}
              <div className='relative w-full'>

                <FaLink className='absolute left-2 top-5 text-gray-500'/>

                <textarea
                  placeholder='Your Message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className='w-full h-40 sm:h-52 border border-gray-500 rounded-md p-3 pl-7 resize-none outline-none focus:border-red-500'
                />

              </div>

              <br />

              {/* Button */}
              <button
                className='rounded-lg border border-red-400 w-full p-3 bg-red-500 text-white hover:bg-red-600 transition'
                type='submit'
                disabled={loading}
              >

                {loading ? (
                  "Sending..."
                ) : (
                  <div className='flex items-center justify-center gap-3'>
                    <FaTelegramPlane size={15} />
                    <h1>Send Message</h1>
                  </div>
                )}

              </button>

            </form>

            {status === "success" && (
              <p className='text-green-600 font-semibold mt-3 text-center'>
                ✔️ Message sent successfully!
              </p>
            )}

            {status === "error" && (
              <p className='text-red-600 font-semibold mt-3 text-center'>
                ❌ Failed to send Message!
              </p>
            )}

          </div>

        </div>

      </div>

      <br />
      <br />

      {/* Google Map */}
      <div className='max-w-7xl mx-auto h-[250px] sm:h-[300px] md:h-[350px] px-4 sm:px-5 rounded-2xl overflow-hidden flex justify-center items-center'>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25422.842671301532!2d77.3053352530502!3d28.339359575354127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdb98e43a52c7%3A0xa3688094e68c35b2!2sBallabhgarh%2C%20Faridabad%2C%20Haryana!5e1!3m2!1sen!2sin!4v1785568399105!5m2!1sen!2sin"

          width="100%"
          height="100%"

          style={{ border : 0 }}

          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title='location'

          className='w-full h-full border border-gray-500 rounded-2xl'
        >

        </iframe>

      </div>

      <br />

    </div>
  )
}

export default Contact