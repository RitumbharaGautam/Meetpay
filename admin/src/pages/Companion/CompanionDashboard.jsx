import React from "react";
import { useContext } from "react";
import { CompanionContext } from "../../context/CompanionContext";
import { useEffect } from "react";
import { FaUserAlt } from "react-icons/fa";
import { FaSwatchbook } from "react-icons/fa6";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { AppContext } from "../../context/AppContext";
import { FaListAlt } from "react-icons/fa";
import { ImCancelCircle } from "react-icons/im";
import { FaRegCheckCircle } from "react-icons/fa";

const CompanionDashboard = () => {
  const { dashData, setDashData, getDashData, cToken, completeBooking, cancelBooking } = useContext(CompanionContext);
  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (cToken) {
      getDashData();
    }
  }, [cToken]);

  return (
    dashData && (
      <div className="m-5">
        <div className="flex flex-wrap gap-5">
          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded-lg border-2 border-[#6270cd] cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300">
            <RiMoneyRupeeCircleFill className="w-12 text-[#6270cd] size-12" />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {currency}
                {dashData.earnings}
              </p>
              <p className="text-gray-400">Earnings</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded-lg border-2 border-[#6270cd] cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300">
            <FaSwatchbook className="w-10 text-[#6270cd] size-10" />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.bookings}
              </p>
              <p className="text-gray-400">Bookings</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded-lg border-2 border-[#6270cd] cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300">
            <FaUserAlt className="w-10 text-[#6270cd] size-10" />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.users}
              </p>
              <p className="text-gray-400">Users</p>
            </div>
          </div>
        </div>

        <div className="bg-white">
          <div className="flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t-lg border border-gray-400 ">
            <FaListAlt className="size-4.5 text-[#6270cd]" />
            <p className="font-semibold text-gray-600">Latest Bookings</p>
          </div>

          <div className="pt-4 border border-t-0 border-gray-400 ">
            {dashData.latestBookings.map((item, index) => (
              <div
                className="flex items-center px-6 py-3 gap-3 hover:bg-gray-100"
                key={index}
              >
                <img
                  className="rounded-full w-10 h-10 object-cover"
                  src={item.userData.image}
                  alt=""
                />
                <div className="flex-1 text-sm">
                  <p className="text-gray-800 font-medium">
                    {item.userData.name}
                  </p>
                  <p className="text-gray-600">
                    {slotDateFormat(item.slotDate)}
                  </p>
                </div>
                {item.cancelled ? (
                  <p className="text-red-400 text-xs font-medium">Cancelled</p>
                ) : item.isCompleted ? (
                  <p className="text-green-600 text-xs font-medium">
                    Completed
                  </p>
                ) : (
                  <div className="flex gap-2">
                    <ImCancelCircle
                      className="cursor-pointer size-6 text-red-400"
                      onClick={() => cancelBooking(item._id)}
                    />
                    <FaRegCheckCircle
                      className="cursor-pointer size-6 text-green-600"
                      onClick={() => completeBooking(item._id)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default CompanionDashboard;
