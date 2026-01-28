import Section from "@/components/section";

export default function AboutSection() {
    return (
        <Section title="About">
            <div className="text-sm/6.5">
                <p>
I’m a full-stack MERN developer focused on building fast, scalable, and business-ready web applications.
        </p>
                <p className="mt-3">
I work with clients to turn ideas into clean, maintainable products—whether that’s a dashboard, admin panel, e-commerce flow, or a custom web solution. I care about structure, performance, and usability, not just visuals.
                </p>
                 <p className="mt-3">


I don’t deliver throwaway code. I build solutions that are easy to extend, integrate, and ship.                        </p>
            </div>
        </Section>
    );
}