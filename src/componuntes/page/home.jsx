import React, { useEffect, useState } from "react";
import CardMeme from "../Card.jsx";
import { meme } from "../../api/meme";
const Home = () => {
  const [data, setData] = useState([])
  useEffect(() => {
    meme().then(memes => setData(memes.data.memes))
  }, [])
  return (
    <div className="row">
      {
        data.map((item) =>{
        return (
          <CardMeme key={item.id} Img={item.url} Title={item.name} />
          )
        })
      }
    </div>
  );
}
export default Home;