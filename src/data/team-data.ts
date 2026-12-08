import { StaticImageData } from "next/image";

import team_img_1 from "@/assets/images/team/team1.png";
import team_img_2 from "@/assets/images/team/team2.png";
import team_img_3 from "@/assets/images/team/team3.png";
import team_img_4 from "@/assets/images/team/team4.png";

export interface TeamItem {
  id: number;
  img: StaticImageData;
  name: string;
  role: string;
  dataAos?: string;
  dataAosDelay?: number;
}

/** Core MFAB delivery team only (no template placeholders). */
const team_data: TeamItem[] = [
  {
    id: 1,
    img: team_img_1,
    name: "Imran Liaquat",
    role: "Solution Architect",
    dataAos: "fade-up",
    dataAosDelay: 300,
  },
  {
    id: 2,
    img: team_img_2,
    name: "Maryam Imran",
    role: "UI/UX Designer",
    dataAos: "fade-up",
    dataAosDelay: 400,
  },
  {
    id: 3,
    img: team_img_3,
    name: "Fatima Imran",
    role: "Head of Development",
    dataAos: "fade-up",
    dataAosDelay: 500,
  },
  {
    id: 4,
    img: team_img_4,
    name: "Taha Kashif",
    role: "Full Stack Developer",
    dataAos: "fade-up",
    dataAosDelay: 600,
  },
];

export default team_data;
