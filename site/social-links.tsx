import { FiLinkedin } from "react-icons/fi";
import { BsTwitterX } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";

const socialMediaLinks: SocialMediaLink[] = [
    {
      title: "linkedin",
      href: "https://www.linkedin.com/in/zacharysturman/",
      icon: FiLinkedin,
    },
    {
      title: "twitter",
      href: "https://twitter.com/zachary_sturman",
      icon: BsTwitterX,
    },
    {
      title: "github",
      href: "https://github.com/ZSturman",
      icon: FaGithub,
    },
    {
      title: "email",
      href: "mailto:zasturman@gmail.com",
      icon: FaEnvelope,
    },
    {
      title: "resume",
      href: "https://zacharysturman.com/resume",
      icon: FaFileAlt,
    },
  ];

  export default socialMediaLinks;
  