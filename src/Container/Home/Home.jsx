import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Article from "../../components/Article/Article";
import Sobre from "../../components/Sobre/Sobre"
import Habilidades from "../../components/Habilidades/Habilidades";

function Home() {
  return (
    <div>
      <Navbar />
      <Article />
      <Sobre />
      <Habilidades />
    </div>
  );
}

export default Home;



