import Section from "@/components/section";

export default function SkillsSection() {
  const skills = [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "PostgreSQL",
    "MySQL",
    "REST APIs",
    "Git & GitHub",
  ];

  return (
    <Section title="Skills">
      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <p
            key={skill}
            className="border cursor-default border-gray-300 hover:bg-gray-100/70 text-gray-600 text-[13px] rounded-full px-5 py-1.5"
          >
            {skill}
          </p>
        ))}
      </div>
    </Section>
  );
}
