import Section from "@/components/section";

const education = [
  {
    degree: "Associate Degree Program (ADP)",
    institute: "Riphah International College and University",
    start: "May - 2022",
    end: "June - 2024",
    description:
      "Completed an Associate Degree Program with a strong focus on core computing concepts, practical coursework, and applied problem-solving.",
  },
  {
    degree: "Master of Science in Information Technology (MSc IT)",
    institute: "University of Sargodha",
    start: "Feb - 2025",
    end: "Jan - 2027",
    description:
      "Currently pursuing an MSc with emphasis on advanced software engineering concepts, system design, and real-world application development.",
  },
];


export default function EducationSection() {
  return (
    <Section title="Education">
         <div className="space-y-6">
      {education.map((item, index) => (
        <div
          key={index}
          className="w-full border border-gray-200 p-6 rounded-xl"
        >
          <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
              <div>
                <h3 className="text-base font-medium text-gray-800">
                  {item.degree}
                </h3>
                <div>{item.institute}</div>
              </div>
            </div>
            <div>
              {item.start} - {item.end}
            </div>
          </div>

          <p className="mt-6 text-gray-500">{item.description}</p>
        </div>
      ))}
</div>
    </Section>
  );
}
