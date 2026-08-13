import React from "react";
import { asuaold, asuanew, boatengold, boatengnew } from "../assets/images";
import { FaCheckCircle } from "react-icons/fa";

const ProjectStatus = () => {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="font-poppins font-semibold text-3xl text-center text-red mb-8">
        Project Status
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 lg:px-20 md:px-32 sm:px-10">
        {/* Achievements Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center">
          <FaCheckCircle className="text-4xl text-orange mb-4" />
          <h3 className="text-lg font-semibold text-orange mb-2">
            Achievements
          </h3>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed font-poppins text-center">
            <li>20 community reading clubs established, expanded from 10.</li>
            <li>Nyinanufu Community Library officially handed over.</li>
            <li>Thousands of storybooks distributed to reading clubs.</li>
          </ul>
        </div>

        {/* Milestones Card */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center">
          <FaCheckCircle className="text-4xl text-orange mb-4" />
          <h3 className="text-lg font-semibold text-orange mb-2">Milestones</h3>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed font-poppins text-center">
            <li>Reached more than 2,500 children across 20 communities.</li>
            <li>
              Cluster Library Days held with 17 reading clubs and 178
              children.
            </li>
            <li>
              117+ weekly reading sessions conducted over a three-month
              period.
            </li>
          </ul>
        </div>

        {/* Reach Overview Section */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-orange mb-4">
            Reach Overview
          </h3>
          <div className="w-full space-y-4 text-center">
            <div>
              <p className="text-3xl font-bold text-orange">2,500+</p>
              <p className="text-gray-700 font-poppins text-sm">
                Children reached (1,675 girls, 825 boys)
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange">20</p>
              <p className="text-gray-700 font-poppins text-sm">
                Communities served, up from 10
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange">20</p>
              <p className="text-gray-700 font-poppins text-sm">
                Community reading clubs established
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="mt-12 px-6 lg:px-20">
        <h3 className="text-lg font-semibold text-orange text-center mb-6">
          Renovation Highlights
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Image 1 */}
          <div className="text-center">
            <img
              src={asuaold}
              alt="Asuadei Before Renovation"
              className="rounded-lg shadow-md"
            />
            <p className="text-sm font-poppins text-gray-700 mt-2">
              Asuadei Before Renovation
            </p>
          </div>
          {/* Image 2 */}
          <div className="text-center">
            <img
              src={asuanew}
              alt="Asuadei After Renovation"
              className="rounded-lg shadow-md"
            />
            <p className="text-sm font-poppins text-gray-700 mt-2">
              Asuadei After Renovation
            </p>
          </div>
          {/* Image 3 */}
          <div className="text-center">
            <img
              src={boatengold}
              alt="Boatengkrom Before Renovation"
              className="rounded-lg shadow-md"
            />
            <p className="text-sm font-poppins text-gray-700 mt-2">
              Boatengkrom Before Renovation
            </p>
          </div>
          {/* Image 4 */}
          <div className="text-center">
            <img
              src={boatengnew}
              alt="Boatengkrom After Renovation"
              className="rounded-lg shadow-md"
            />
            <p className="text-sm font-poppins text-gray-700 mt-2">
              Boatengkrom After Renovation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectStatus;
