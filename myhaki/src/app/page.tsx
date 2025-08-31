import Image from "next/image";
import Footer from "./shared_components/footer";
import CaseSteps from "./components/how_it_works/page";
import NavBar from "./shared_components/navbar";

export default function Home() {
  return (
    <div>
      <NavBar />
      <CaseSteps />
      <Footer />

    </div>
  );
}
