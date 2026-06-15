import { useRef } from "react";

function SearchStudent() {
  const inputRef = useRef();

  const searchStudent = () => {
    alert(`Searching for ${inputRef.current.value}`);
  };

  return (
    <>
      <input ref={inputRef} placeholder="Enter Student ID" />
      <button onClick={searchStudent}>Search</button>
    </>
  );
}

export default SearchStudent;