import Image from "next/image";
import Navbar from "./components/Navbar";
import MainComponent from "./components/MainComponent";
import Section from "./components/Section";
import Cards from "./components/Cards";


export default function Home() {
  return (
    <>
    <Navbar />
    <MainComponent />
   
    <Cards />
     <Section />
    </>
  );
}
