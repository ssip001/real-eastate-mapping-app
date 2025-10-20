import SocialButton from "./basic/SocialButton";
import logo from "@/public/assets/icons/logo_temp.jpg"
import { LuFacebook } from "react-icons/lu";
import { PiTwitterLogoBold } from "react-icons/pi";
import { LiaInstagram } from "react-icons/lia";
import { RiLinkedinLine } from "react-icons/ri";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { MdMailOutline } from "react-icons/md";
import { IoIosArrowForward } from "react-icons/io";
import LanguageIcon from '@mui/icons-material/Language';
import Image from "next/image";


export default function Footer() {
  const socialIcons = [
    <LuFacebook key="facebook" />,
    <PiTwitterLogoBold key="twitter" />,
    <LiaInstagram key="instagram" />,
    <RiLinkedinLine key="linkedin" />
  ]


  return (
    <footer className="w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16 bg-gray-900">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4 text-[#4B5563] sm:col-span-2 lg:col-span-1 order-1">
            <div className="flex items-start gap-2">
              <div className="w-[120px] sm:w-[150px] flex items-start justify-start">
                <Image src={logo} alt="logo" className="h-8 sm:h-9 w-auto" />
              </div>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              Free, user-friendly platform for investors, brokers &amp; researchers. Comprehensive data on Japan&apos;s real estate investment trusts.
            </p>
            <div className="flex gap-3">
              {socialIcons.map((icon, index) => (
                <SocialButton key={index} icon={icon} />
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="order-2 sm:order-2 lg:order-2">
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Map', 'REITs', 'Transactions'].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center gap-1 text-[#4B5563] hover:text-white transition-colors">
                    <IoIosArrowForward className="text-xs" /> <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="order-3 sm:order-3 lg:order-3">
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              {['About Us', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Data Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center gap-1 text-[#4B5563] hover:text-white transition-colors">
                    <IoIosArrowForward className="text-xs" /> <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 order-4 sm:order-4 lg:order-4">
            <h4 className="text-white font-semibold">Contact</h4>
            <div className="space-y-2 text-sm text-[#4B5563]">
              <div className="flex items-start gap-2 hover:cursor-pointer hover:text-white">
                <span className="text-[16px] mt-0.5 flex-shrink-0"><IoLocationOutline /></span>
                <span className="leading-relaxed">Marunouchi, Chiyoda-ku, Tokyo, Japan</span>
              </div>
              <div className="flex items-center gap-2 hover:cursor-pointer hover:text-white">
                <span className="text-[16px] flex-shrink-0"><MdOutlinePhone /></span>
                <span>+81 3-1234-5678</span>
              </div>
              <div className="flex items-center gap-2 hover:cursor-pointer hover:text-white">
                <span className="text-[16px] flex-shrink-0"><MdMailOutline /></span>
                <span>info@reitdata.jp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
            © 2025 REITData. All rights reserved.
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors text-[#6B7280] flex items-center gap-1">
              <LanguageIcon fontSize="small" />
              <span>English</span>
            </a>
            <a href="#" className="hover:text-white transition-colors text-[#6B7280] flex items-center gap-1">
              <LanguageIcon fontSize="small" />
              <span>Sitemap</span>
            </a>
            <a href="#" className="hover:text-white transition-colors text-[#6B7280]">
              <span>Accessibility</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}