import Section from "@/components/section";

export default function ContactSection() {
  return (
    <Section title="Contact">
      <table className="table-auto mr-auto">
        <tbody>
          <tr>
            <td className="pr-4 py-2">Email:</td>
            <td className="py-2 text-gray-500">
              <a
                href="mailto:saifurrehman7224@gmail.com"
                className="hover:text-gray-800 transition"
              >
                saifurrehman7224@gmail.com
              </a>
            </td>
          </tr>
          <tr>
            <td className="pr-4 py-2">Phone:</td>
            <td className="py-2 text-gray-500">
              <a
                href="tel:+923001234567"
                className="hover:text-gray-800 transition"
              >
                +92 346 2104787
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </Section>
  );
}
