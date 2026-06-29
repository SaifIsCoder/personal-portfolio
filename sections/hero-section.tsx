import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Linkedin, Github } from "lucide-react";
import Background from "@/components/background";
export default function HeroSection() {
  return (
    <main className="flex flex-col items-center max-md:px-4 h-screen justify-center">
      <Background />

      {/* <Image
        src="/assets/user-image.png"
        alt="Profile Image"
        className="size-36 rounded-full"
        width={144}
        height={144}
      /> */}

      <h2 className="text-4xl md:text-6xl font-semibold mt-6">
        Saif ur Rehman
      </h2>
      <p className="text-2xl md:text-3xl font-mono mt-6">
        Full-Stack Web Engineer
      </p>
      <div className="mt-6 flex items-center">
        <a
          href="mailto:saifurrehman7224@gmail.com?subject=Freelance%20Project%20Inquiry"
          className="group inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-2.5 rounded-lg transition"
        >
          Hire Me
          <ArrowRightIcon className="ml-2 size-5 transition-transform group-hover:translate-x-0.5" />
        </a>

        <a
          href="/Saif_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-4 inline-flex items-center border-2  hover:bg-gray-100/70 px-5.5 py-2.5 rounded-lg transition border-indigo-600 text-indigo-600 hover:text-indigo-700"
        >
          View Resume
        </a>
      </div>

      <div className="space-x-6 mt-10 flex">
        <Link href="https://www.linkedin.com/in/saif-ur-rehman-733138284/" target="_blank" rel="noopener noreferrer" className=" text-[#0a66c2] ">
          <Linkedin />
        </Link>
        <Link href="https://github.com/SaifIsCoder" target="_blank" rel="noopener noreferrer" className=" text-[#333] ">
          <Github />
        </Link>
      </div>
    </main>
  );
}
