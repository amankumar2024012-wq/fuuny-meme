import React, { useRef, useState } from "react";
import Draggable from "react-draggable";

const Text = () => {
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState("Double click to edit");

  const nodeRef = useRef(null);

  const handleOnchange = (e) => {
    setVal(e.target.value);
  };

  return (
    <Draggable nodeRef={nodeRef}>
      <div ref={nodeRef}>
        {
          editMode ? (
            <input
              value={val}
              onChange={handleOnchange}
              onBlur={() => setEditMode(false)}
              autoFocus
            />
          ) : (
            <h1 onDoubleClick={() => setEditMode(true)}>
              {val}
            </h1>
          )
        }
      </div>
    </Draggable>
  );
};

export default Text;