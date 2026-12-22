import { Instagram, Mail } from "lucide-react";
import { EMAIL, INSTAGRAM_URL, THREADS_URL } from "@/constants/contact";
import { ThreadsIcon } from "./ThreadsIcon";

const CONTACTS = [
  { name: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
  { name: "Instagram", href: INSTAGRAM_URL, Icon: Instagram },
  { name: "Threads", href: THREADS_URL, Icon: ThreadsIcon },
];

export function ContactIcons() {
  return (
    // Each link is larger than its icon. The margin lines the first icon up with the text above.
    <ul className="-ml-3 flex">
      {CONTACTS.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
            aria-label={name}
            title={name}
            className="grid size-11 place-items-center rounded-full text-black transition-colors hover:text-[#A3431A] motion-reduce:transition-none"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
