import Section from "@/components/section";
import Image from "next/image";

export default function ExperienceSection() {
  const experience = [
    {
      title: "Full-Stack MERN Developer",
      company: "Freelance / Remote",
      location: "Remote",
      start: "July - 2024",
      end: "Jan - 2026",
      description: [
        "Designed and developed full-stack web applications using MongoDB, Express, React, and Node.js.",
        "Built responsive dashboards, admin panels, and business-focused web solutions.",
        "Integrated third-party APIs, authentication systems, and role-based access control.",
        "Collaborated with clients to convert requirements into scalable, maintainable products.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Independent Projects",
      location: "Remote",
      start: "March - 2023",
      end: "May - 2024",
      description: [
        "Developed and customized responsive websites using modern HTML, CSS, JavaScript, and React.",
        "Worked on e-commerce templates, UI optimization, and performance improvements.",
        "Focused on clean UI, reusable components, and production-ready code structure.",
      ],
    },
  ];

  return (
    <Section title="Experience">
      <div className="space-y-6">
        {experience.map((experience) => (
          <div
            key={experience.title}
            className="w-full border border-gray-200 p-6 rounded-xl"
          >
            <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                <div>
                  <h3 className="text-base font-medium text-gray-800">
                    {experience.title}
                  </h3>
                  <div>{experience.company}</div>
                </div>
              </div>
              <div>
                {experience.start} - {experience.end}
              </div>
            </div>
            <ul className="list-disc px-5 mt-6 text-gray-500 space-y-2">
              {experience.description.map((description) => (
                <li key={description}>{description}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
