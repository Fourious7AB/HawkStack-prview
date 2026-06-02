import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup, faRocket, faCrosshairs } from "@fortawesome/free-solid-svg-icons";

export default function ApproachSection() {
  const cards = [
    {
      title: "Logic's Framework",
      desc: "Precision-engineered structures & analytics",
      icon: faLayerGroup,
      color: "bg-red-600",
    },
    {
      title: "Innovation's Leap",
      desc: "Data-driven, agile methodologies",
      icon: faRocket,
      color: "bg-blue-600",
    },
    {
      title: "Insight's Depth",
      desc: "Predictive modeling & deep analytics",
      icon: faCrosshairs,
      color: "bg-green-700",
    },
  ];

  return (
    <div className="w-full py-20 flex flex-col items-center bg-white">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center">
        <span className="text-blue-500">Hawk</span>
        <span className="text-purple-500">Stack's</span>{" "}
        <span className="text-black">Approach</span>
      </h2>

      <p className="text-gray-500 text-center mt-4 max-w-3xl">
        HawkStack Technologies accelerates digital evolution with DevOps, Cloud, 
        Automation, and Security expertise—driving innovation and faster time-to-market.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 w-full max-w-6xl px-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-8 flex flex-col gap-6 
                       transition-all duration-300 hover:shadow-xl group"
          >
            {/* Icon */}
            <div
              className={`w-16 h-16 ${card.color} rounded-xl flex items-center justify-center 
                          transition-transform duration-300 group-hover:rotate-[30deg]`}
            >
              <FontAwesomeIcon
                icon={card.icon}
                className="text-white text-3xl"
              />
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-gray-900">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
