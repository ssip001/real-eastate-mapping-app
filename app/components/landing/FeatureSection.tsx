"use client"

import MapIcon from '@mui/icons-material/Map';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import ShowChartIcon from '@mui/icons-material/ShowChart';


export default function FeatureSection() {
  
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-[#111827]">Powerful REIT Analytics Platform</h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          Gain a competitive advantage with our comprehensive platform designed to empower investors with unparalleled insights into the REIT market.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 lg:mb-12">
          {[{
            title: 'Interactive Property Map',
            desc: 'Visualize property locations and performance metrics with our intuitive map interface.',
            icon: <MapIcon />,
            bgColor: "DBEAFE",
            txtColor: "2563EB",
          }, {
            title: 'Performance Analytics',
            desc: 'Transform raw data into actionable insights with advanced analytics and visualization tools.',
            icon: <SignalCellularAltIcon />,
            bgColor: "CCFBF1",
            txtColor: "0D9488",
          }, {
            title: 'Market Insights',
            desc: 'Get the latest market trends, news, and expert analysis on Japan\'s REIT market.',
            icon: <ShowChartIcon />,
            redirect_label: "Access Insights",
            redirect_link: "",
            bgColor: "F3E8FF",
            txtColor: "9333EA",
          }].map((f) => (
            <div key={f.title} className="text-start p-6 shadow-lg rounded-lg">
              <div
                className="inline-flex text-4xl mb-4 p-4 rounded-lg"
                style={{ backgroundColor: `#${f.bgColor}`, color: `#${f.txtColor}` }}
              > {f.icon} </div>
              <h3 className="text-[#111827] text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-[#111827] mb-4">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}