import Image from "next/image";
import styles from "./page.module.css";
import Banner from "@/components/Banner";
import UseCases from "@/components/UseCases";
import AiFunctionality from "@/components/AiFunctionalities";
import SendEmail from "@/components/SendEmail";

export default function Home() {
  return (
    <div className={``}>
      <Banner/>
      <UseCases/>
      <AiFunctionality/>
      <SendEmail/>
    </div>
  );
}
