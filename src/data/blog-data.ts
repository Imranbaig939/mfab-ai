import blog_img_1 from "@/assets/images/portfolio/thumb11.png";
import blog_img_2 from "@/assets/images/blog/b2.png";
import blog_img_3 from "@/assets/images/blog/b3.png";
import { StaticImageData } from "next/image";

export interface BlogItem {
  id: number;
  img: StaticImageData;
  category: string;
  date: string;
  readTime: string;
  title: string;
  link: string;
  dataAos?: string;
  dataAosDelay?: number;
}

const year = new Date().getFullYear();

const blog_data: BlogItem[] = [
  {
    id: 1,
    img: blog_img_1,
    category: "Data Visualization",
    date: `20 June ${year}`,
    readTime: "8 min read",
    title: "How executive dashboards improve program monitoring",
    link: "/single-blog",
    dataAos: "fade-up",
    dataAosDelay: 500,
  },
  {
    id: 2,
    img: blog_img_2,
    category: "Mobile Apps",
    date: `18 June ${year}`,
    readTime: "10 min read",
    title: "Designing field apps that sync with central analytics",
    link: "/single-blog",
    dataAos: "fade-up",
    dataAosDelay: 600,
  },
  {
    id: 3,
    img: blog_img_3,
    category: "E-commerce",
    date: `16 June ${year}`,
    readTime: "7 min read",
    title: "Building e-commerce platforms that operations teams trust",
    link: "/single-blog",
    dataAos: "fade-up",
    dataAosDelay: 700,
  },
];

export default blog_data;
