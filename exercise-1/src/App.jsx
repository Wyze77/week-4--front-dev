import React from "react";
function Header() {
  return (
    <header className="block">
      <h2>Welcome to this course!</h2>
    </header>
  );
}

function App() {
  return (
    <>
      <Header /> 
      <main className="block">
        <p>
          React (also known as React.js or ReactJS) is a free and open-source
          front-end JavaScript library for building user interfaces based on
          components. It is maintained by Meta (formerly Facebook) and a
          community of individual developers and companies.
        </p>
        <p>You can find the React doc at https://react.dev/</p>
      </main>
    </>
  );
}

export default App;