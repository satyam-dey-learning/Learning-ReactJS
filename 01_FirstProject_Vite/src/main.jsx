import ReactDOM from "react-dom/client";
import React from "react";
import App from "./App.jsx";

// createRoot(document.getElementById('root')).render(
//     <App />
// )

function MyApp() {
  return (
    <div>
      <h1>Custom App | Satyam</h1>
    </div>
  );
}

// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }

const anotherElement = (
  <a href="https://google.com" target="_blank">
    Visit google
  </a>
);

const reactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "click me to visit google",
  anotherElement
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    {reactElement}
    <App />
    <MyApp />
  </>
);
