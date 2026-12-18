export type ContactIcon = "linkedin" | "github" | "blog" | "phone" | "mail";

export const contactLists: { name: string; link: string; icon: ContactIcon }[] =
  [
    {
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/md-al-amin-sahed/",
      icon: "linkedin",
    },
    {
      name: "Github",
      link: "https://github.com/alaminsahed",
      icon: "github",
    },
    {
      name: "Blog",
      link: "https://sahedthought.hashnode.dev/",
      icon: "blog",
    },
    {
      name: "Phone",
      link: "tel:+8801780782764",
      icon: "phone",
    },
    {
      name: "email",
      link: "mailto:alaminsahed101@gmail.com",
      icon: "mail",
    },
  ];
