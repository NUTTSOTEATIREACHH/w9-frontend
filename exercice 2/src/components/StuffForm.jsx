import React from "react";

export default function StuffForm({sendProduct}) {
  let [Name, setname] = React.useState("");
  let [Price, setprice] = React.useState("");

  function handleClick() {
      event.preventDefault();
      sendProduct(Name, Price);
  }

  return (
    <form className="stuff-form">
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" value={Name} onChange={x => setname(x.target.value)}/>

      <p>Stuff price</p>
      <input type="search" placeholder="15" value={Price} onChange={x => setprice(x.target.value) }/>

      <button onClick={handleClick}>Add Stuff</button>
    </form>
  );
}
