import React from "react";

const services = [
  {
    title: "General Medicine",
    description:
      "Our general medicine department handles comprehensive primary care and internal medicine, ensuring early diagnosis and effective treatment for a wide range of illnesses.",
    icon: "🩺",
  },
  {
    title: "Emergency & Trauma Care",
    description:
      "24/7 emergency care with quick response teams, advanced life-support systems, and specialized trauma units to handle critical situations.",
    icon: "🚑",
  },
  {
    title: "Pediatrics",
    description:
      "Specialized pediatricians offer gentle, high-quality care for infants, toddlers, and adolescents including vaccinations, growth assessments, and acute illness treatment.",
    icon: "👶",
  },
  {
    title: "Surgical Services",
    description:
      "State-of-the-art surgical suites for general, laparoscopic, orthopedic, cardiac, and neurological procedures performed by experienced surgeons.",
    icon: "🏥",
  },
  {
    title: "Maternity & Gynecology",
    description:
      "Comprehensive maternity services including prenatal care, labor & delivery, postnatal care, as well as gynecological diagnostics and surgery.",
    icon: "🤰",
  },
  {
    title: "Radiology & Imaging",
    description:
      "High-definition digital X-rays, CT scans, MRIs, and ultrasounds performed by trained radiologists for accurate and timely diagnostics.",
    icon: "🖼️",
  },
  {
    title: "Dental Care",
    description:
      "Routine dental checkups, cosmetic dentistry, orthodontics, and oral surgeries handled by skilled dental professionals.",
    icon: "🦷",
  },
  {
    title: "Cardiology",
    description:
      "Advanced cardiac diagnostics, interventions, and rehabilitation under the guidance of expert cardiologists and modern equipment.",
    icon: "❤️",
  },
  {
    title: "Physiotherapy & Rehabilitation",
    description:
      "Tailored physical therapy programs to aid recovery from surgery, injury, stroke, or chronic conditions like arthritis.",
    icon: "🧘",
  },
];

const Services = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-orange-300 text-white py-16 text-center">
        <h1 className="sm:text-4xl text-2xl pt-10 font-bold mb-4">Our Medical Services</h1>
        <p className="sm:text-lg text-base max-w-2xl mx-auto">
          Providing comprehensive, compassionate care across all specialties. Explore the full range of our healthcare services designed for you and your family.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto p-6 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition-all p-6"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              {service.title}
            </h2>
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center py-12 bg-blue-100 mt-12">
        <h2 className="sm:text-3xl text-2xl font-semibold mb-4">
          Need a Specialist Consultation?
        </h2>
        <p className="mb-6 max-w-xl text-base sm:text-lg mx-auto text-gray-700">
          Book an appointment with our experienced medical team and take the first step toward better health.
        </p>
        <button className="bg-yellow-300 text-white px-6 py-3 rounded-lg hover:bg-yellow-400 transition">
          Book an Appointment
        </button>
      </div>
    </div>
  );
};

export default Services;

