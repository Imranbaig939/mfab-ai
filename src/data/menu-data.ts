
interface MenuItem {
  title: string;
  link: string;
  has_dropdown: boolean;
  sub_menus?: {
    title: string;
    link: string;
    has_sub_dropdown?: boolean;
    sub_menus?: {
      title: string;
      link: string;
    }[];
  }[];
}[];

 


const menu_data: MenuItem[]  = [
  {
    title: "Home",
    link: "/",
    has_dropdown: false,
  },
  {
    title: "About Us",
    link: "/about",
    has_dropdown: false,
  },
  {
    title: "Blog",
    link: "#",
    has_dropdown: true,
    sub_menus: [
      { title: "Blog", link: "/blog" },
      { title: "Blog Details", link: "/single-blog" },
    ],
  },
  {
    title: "Contact",
    link: "/contact-us1",
    has_dropdown: false,
  },
];

export default menu_data;