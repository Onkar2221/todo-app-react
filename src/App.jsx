import { useState } from "react";
import "./App.css";
import AddToDo from "./components/AddToDo";
import Heading from "./components/heading";
import Item from "./components/Item";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const initialData = [
    {
      name: "bulk milk",
      dueDate: "4-10-26",
    },
    {
      name: "Vikhe college",
      dueDate: "6-12-26",
    },
    {
      name: "SSVMP",
      dueDate: "1-01-25",
    },
  ];

  const [data, setData] = useState(initialData);

  // ✅ Add this here
  data.map((item) => {
    console.log(item.name);
  });

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added:  ${itemName}   Date: ${itemDueDate}`);

    const newTodoItem = [...data, { name: itemName, dueDate: itemDueDate }];
    setData(newTodoItem);
  };

  const clickDeleteButton = (itemName) => {
    console.log(`Delete data of name : ${itemName}`);

    const afterDeleteData = data.filter((item) => item.name !== itemName);
    setData(afterDeleteData);
  };

  return (
    <>
      <Heading />
      <AddToDo onNewItem={handleNewItem} />
      {data.length === 0 && <WelcomeMessage />}

      {data.map((item, index) => (
        <Item
          key={index}
          name={item.name}
          dueDate={item.dueDate}
          handleDeleteButton={clickDeleteButton}
        />
      ))}
    </>
  );
}

export default App;
