import React, { useState } from "react";
import { RiApps2AddFill } from "react-icons/ri";

const AddToDo = ({ onNewItem }) => {
  const [todoName, setTodoName] = useState("");

  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    console.log(event.target.value);
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    console.log(event.target.value);
    setDueDate(event.target.value);
  };

  const handleAddButton = () => {
    onNewItem(todoName, dueDate);

    setDueDate(""); // After send value blank
    setTodoName(""); // After send value blank
  };

  return (
    <div className="container text-center mt-3">
      <div className="row">
        <div className="col">
          <input
            type="text"
            placeholder="Enter ToDo Here"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col">
          <input
            type="date"
            name=""
            id=""
            onChange={handleDateChange}
            value={dueDate}
          />
        </div>
        <div className="col">
          <button className="btn btn-success" onClick={handleAddButton}>
            <RiApps2AddFill />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToDo;
