// import { useEffect, useState } from "react";

// function useWindowWidth() {
//   const [width, setWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     function handleResize() {
//       setWidth(window.innerWidth);
//     }

//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   return width;
// }

function AppA() {
  const width = useWindowWidth();
  return <p>window A width is {width}</p>;
}

function AppB() {
  const width = useWindowWidth();
  return <p>window B width is {width}</p>;
}

//export default App;
