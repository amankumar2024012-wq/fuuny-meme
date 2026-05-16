import { useState, useRef } from "react";
import React from "react";
import Text from "../text";
import { useSearchParams } from "react-router-dom";
import * as htmlToImage from "html-to-image";

const Editpage = () => {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);

  const memeRef = useRef(null);

  const addText = () => {
    setCount(count + 1);
  };

  const saveMeme = async () => {
    const dataUrl = await htmlToImage.toJpeg(memeRef.current);

    const link = document.createElement("a");
    link.download = "meme.jpeg";
    link.href = dataUrl;
    link.click();
  };

  return (
    <div>
      <div ref={memeRef} className="meme mt-5 mb-5">
        <img
          src={params.get("url")}
          width={"250px"}
        />

        {
          Array(count)
            .fill(0)
            .map((_, index) => (
              <Text key={index} />
            ))
        }
      </div>

      <button onClick={addText}>
        add text
      </button>

      <button variant="success" onClick={saveMeme}>
        save
      </button>
    </div>
  );
};

export default Editpage;