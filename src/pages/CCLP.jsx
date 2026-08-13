import React from "react";
import { Link } from "react-router-dom";
import ReactSlick from "react-slick";
import {
  FaBook,
  FaBookOpen,
  FaChild,
  FaChartLine,
  FaArrowLeft,
  FaHandshake,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTasks,
  FaBuilding,
  FaCheckCircle,
  FaChalkboardTeacher,
} from "react-icons/fa";
import { reading, club } from "../assets/images";
import QuickStats from "../components/QuickStats";
import ProjectStatus from "../components/ProjectStatus";
import { useLanguage } from "../contexts/LanguageContext";
import { en } from "../translations/en";
import { fr } from "../translations/fr";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Slider = ReactSlick.default ?? ReactSlick;

const successStories = [
  "“Reading interest has improved to the point that some children come to my house to call me for us to have reading sessions. On a scale of 1-10, I would say the reading  improvement is at 7.” – Patron, Asempaneye",
  "“Since our community received the story books, we have experienced an increase in reading interest at the individual level . Even children who did not know how to read have been inspired to read.” – Patron,Abesewa",
  "“For children who would not pick a book because they could not read before now  enjoy  reading club session especially to look at the beautiful pictures in the story books. Generally reading interest has improved tremendously.” – Patron, Potrikrom",
  "“The quiz has given children something to focus on in the short-term. Now they learn and read with expectation.” – Patron, Kunsu",
  "“Though we had a library, reading  interest was low but now the interest has increased  from 2 to 7 on a scale of 1-10.” – Patron, Asuadei",
  "“Through this project, I have had the opportunity to mentor some teachers in the community school especially those who have volunteered to support me with facilitating the reading club session.” – Patron, Duntan Nkwanta",
];

const SuccessStories = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplaySpeed: 5000,
    pauseOnHover: true,
  };
  return (
    <div className="text-center">
      <Slider {...settings}>
        {successStories.map((story, index) => (
          <div key={index} className="px-4">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border-l-4 border-orange">
              <p className="text-gray-700 text-lg leading-relaxed italic">{story}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

const CCLP = () => {
  const { language } = useLanguage();
  const t = language === "en" ? en.cclp : fr.cclp;

  const [heroRef, heroVisible] = useScrollAnimation();
  const [snapshotRef, snapshotVisible] = useScrollAnimation();
  const [objectivesRef, objectivesVisible] = useScrollAnimation();
  const [taskRef, taskVisible] = useScrollAnimation();
  const [howItWorksRef, howItWorksVisible] = useScrollAnimation();
  const [impactRef, impactVisible] = useScrollAnimation();
  const [highlightsRef, highlightsVisible] = useScrollAnimation();
  const [communitiesRef, communitiesVisible] = useScrollAnimation();
  const [lookingAheadRef, lookingAheadVisible] = useScrollAnimation();
  const [storiesRef, storiesVisible] = useScrollAnimation();

  const objectiveIcons = [FaBook, FaBookOpen, FaHandshake, FaChalkboardTeacher, FaChild];
  const howItWorksIcons = [FaUsers, FaChartLine, FaChalkboardTeacher, FaHandshake, FaBook];
  const highlightIcons = [FaBuilding, FaUsers, FaCalendarAlt, FaBookOpen, FaChartLine];

  return (
    <section
      id="pdaafrica"
      className="max-container max-w-full w-full min-h-screen bg-white justify-center font-poppins"
    >
      {/* Back to Projects Button */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-gray-700 hover:text-orange font-semibold transition-colors duration-300 group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      {/* Enhanced Hero Section */}
      <div
        className="relative w-full bg-cover bg-center h-screen"
        style={{ backgroundImage: `url(${reading})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-orange rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Hero Text Content */}
        <div ref={heroRef} className={`relative flex items-center justify-center h-full px-6 ${heroVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
          <div className="text-center text-white max-w-4xl">
            <h1 className="font-poppins font-bold text-4xl sm:text-5xl md:text-7xl mb-3 text-orange drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-xl md:text-2xl mt-4 mb-5 font-poppins text-white/90 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Project Snapshot Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={snapshotRef} className={`text-center mb-8 ${snapshotVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.projectSnapshot}
            </h2>
          </div>

          {/* Project Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-orange to-orange/80 rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-shadow">
              <FaHandshake className="text-3xl mb-3" />
              <div className="text-sm opacity-90 mb-1">{t.partner}</div>
              <div className="text-lg font-bold">Magic Libraries Foundation</div>
            </div>
            <div className="bg-gradient-to-br from-red to-red/80 rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-shadow">
              <FaCalendarAlt className="text-3xl mb-3" />
              <div className="text-sm opacity-90 mb-1">{t.period}</div>
              <div className="text-lg font-bold">2023 – 2026</div>
            </div>
            <div className="bg-gradient-to-br from-orange to-orange/80 rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-shadow">
              <FaMapMarkerAlt className="text-3xl mb-3" />
              <div className="text-sm opacity-90 mb-1">{t.country}</div>
              <div className="text-lg font-bold">Ghana</div>
            </div>
            <div className="bg-gradient-to-br from-red to-red/80 rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-shadow">
              <FaBookOpen className="text-3xl mb-3" />
              <div className="text-sm opacity-90 mb-1">{t.category}</div>
              <div className="text-lg font-bold">Education and Child Literacy</div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-l-4 border-orange">
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              {t.snapshotDescription}
            </p>
          </div>
        </div>
      </section>

      {/* About the Project / Quick Stats */}
      <QuickStats />

      {/* Project Objectives Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={objectivesRef} className={`text-center mb-6 ${objectivesVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.projectObjectives}
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`order-2 lg:order-1 ${objectivesVisible ? 'animate-on-scroll visible fade-in-left' : 'animate-on-scroll fade-in-left'}`}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
                <ul className="space-y-4">
                  {t.objectives.map((objective, index) => {
                    const Icon = objectiveIcons[index];
                    return (
                      <li key={index} className="flex items-start group">
                        <div className="bg-orange/10 rounded-full p-3 mr-4 group-hover:bg-orange transition-colors">
                          <Icon className="text-orange text-xl" />
                        </div>
                        <p className="text-gray-700 leading-relaxed font-poppins text-lg flex-1 pt-1">{objective}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className={`order-1 lg:order-2 ${objectivesVisible ? 'animate-on-scroll visible fade-in-right' : 'animate-on-scroll fade-in-right'}`}>
              <div className="relative group">
                <img
                  src={club}
                  alt="Reading Club"
                  className="mx-auto rounded-2xl shadow-2xl w-full transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDA's Role Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={taskRef} className={`text-center mb-8 ${taskVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              <span className="text-orange">{t.pdasTask}</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-4">
              {t.pdasTaskDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.pdasTaskPoints.map((point, index) => (
              <div key={index} className="bg-gradient-to-br from-orange/5 to-orange/10 rounded-xl p-6 border border-orange/20 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-orange rounded-full p-3 flex-shrink-0">
                    <FaTasks className="text-white text-xl" />
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-1">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the Project Works Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={howItWorksRef} className={`text-center mb-12 ${howItWorksVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.howProjectWorks}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-4">
              {t.howProjectWorksDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.howProjectWorksPoints.map((point, index) => {
              const Icon = howItWorksIcons[index];
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="bg-orange rounded-full p-3 w-fit mb-4">
                    <Icon className="text-white text-xl" />
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">{point.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{point.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Impact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={impactRef} className={`text-center mb-8 ${impactVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.projectImpact}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-4">
              {t.projectImpactIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {t.projectImpactPoints.map((point, index) => (
              <div key={index} className="bg-gradient-to-br from-orange/5 to-orange/10 rounded-lg p-5 border border-orange/20 flex items-start gap-3">
                <FaCheckCircle className="text-orange text-xl mt-1 flex-shrink-0" />
                <p className="text-gray-700 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-red/5 to-red/10 rounded-2xl p-6 md:p-8 border-l-4 border-red">
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              {t.projectImpactNote}
            </p>
          </div>
        </div>
      </section>

      {/* Recent Highlights Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={highlightsRef} className={`text-center mb-12 ${highlightsVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.recentHighlights}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.recentHighlightsPoints.map((point, index) => {
              const Icon = highlightIcons[index];
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 transform group">
                  <div className="bg-orange rounded-full p-3 w-fit mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-white text-xl" />
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{point}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Communities & Stakeholders Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Communities Involved */}
            <div ref={communitiesRef} className={`${communitiesVisible ? 'animate-on-scroll visible fade-in-left' : 'animate-on-scroll fade-in-left'}`}>
              <div className="bg-gradient-to-br from-orange/5 to-orange/10 rounded-2xl p-8 shadow-lg border border-orange/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-orange rounded-full p-3">
                    <FaMapMarkerAlt className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">{t.communitiesInvolved}</h3>
                </div>
                <p className="text-gray-600 mb-6">{t.communitiesIntro}</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {t.communitiesList.map((community, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 text-center shadow-md hover:shadow-lg transition-shadow">
                      <span className="text-gray-700 font-medium">{community}</span>
                    </div>
                  ))}
                </div>
                <p className="text-gray-500 text-sm italic">{t.communitiesNote}</p>
              </div>
            </div>

            {/* Stakeholders Engaged */}
            <div className={`${communitiesVisible ? 'animate-on-scroll visible fade-in-right' : 'animate-on-scroll fade-in-right'}`}>
              <div className="bg-gradient-to-br from-red/5 to-red/10 rounded-2xl p-8 shadow-lg border border-red/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-red rounded-full p-3">
                    <FaUsers className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">{t.stakeholdersEngaged}</h3>
                </div>
                <div className="space-y-4">
                  {t.stakeholdersList.map((stakeholder, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-3">
                        <FaCheckCircle className="text-red text-xl mt-1 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">{stakeholder}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Status Section */}
      <ProjectStatus />

      {/* Success Stories Slider */}
      <section ref={storiesRef} className={`py-16 px-8 text-center bg-gradient-to-b from-gray-100 to-white ${storiesVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {t.storiesOfChange.split(" ")[0]} <span className="text-orange">{t.storiesOfChange.split(" ").slice(1).join(" ")}</span>
          </h2>
          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            {t.storiesDescription}
          </p>
          <div className="mt-12">
            <SuccessStories />
          </div>
        </div>
      </section>

      {/* Looking Ahead Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={lookingAheadRef} className={`text-center mb-8 ${lookingAheadVisible ? 'animate-on-scroll visible fade-up' : 'animate-on-scroll fade-up'}`}>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-2">
              {t.lookingAhead}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-4">
              {t.lookingAheadDescription}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.lookingAheadList.map((activity, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-orange rounded-full p-3 flex-shrink-0">
                    <FaTasks className="text-white text-xl" />
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-1">{activity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default CCLP;
