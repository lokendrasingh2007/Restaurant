import { FaLocationDot } from "react-icons/fa6";
import { IoTimeSharp } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
const Contact = () => {

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">Visit Us</h2>
        <p className="section-subtitle">We'd love to hear from you. Come experience the magic of Flavor Haven.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 p-3 rounded-full">
                <FaLocationDot className="text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-gray-600">123 Gourmet Street, Foodie District<br />New York, NY 10001</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 p-3 rounded-full">
                <IoTimeSharp className="text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Hours</h3>
                <div className="text-gray-600">
                  <p>Mon-Thu: 11Am - 10Pm</p>
                  <p>Fri-Sat: 11Am - 11Pm</p>
                  <p>Sun: 11Am - 12Pm</p>
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 p-3 rounded-full">
                <FaPhone className="text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Contact</h3>
                <p className="text-gray-600">Phone: (555) 123-4567</p>
                <p className="text-gray-600">Email: hello@flavorhaven.com</p>
              </div>
            </div>
          </div>

          {/* Right: Reservation Form */}
          <div id="reservation" className="bg-gray-50 rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-6 text-center">Make a Reservation</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500" placeholder="Name" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500" placeholder="flavorhaven@gami.com" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone</label>
                <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500" placeholder="(555) 123-4567" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Date</label>
                  <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Time</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>6:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Guests</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>2 Guest</option>
                  <option>4 Guests</option>
                  <option>5 Guests</option>
                  <option>7 Guests</option>
                  <option>10+ Guests</option>
                </select>
              </div>
              <button type="submit" className="w-full btn-primary">Reserve Table</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;