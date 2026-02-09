import { RiDeleteBin5Line } from "react-icons/ri";

const Item = ({ name, dueDate, handleDeleteButton }) => {
  // const handleDeleteButton = () => {
  //   console.log("Click on delete button");
  // };

  return (
    <div className="container text-center">
      <div className="row mt-2">
        <div className="col">{name}</div>
        <div className="col">{dueDate}</div>
        <div className="col">
          <button
            className="btn btn-danger"
            onClick={() => handleDeleteButton(name)}
          >
            <RiDeleteBin5Line />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;

// import React from "react";

// const Item = (props) => {
//   return (
//     <div className="container text-center">
//       <div className="row mt-2">
//         <div className="col">{props.name}</div>
//         <div className="col">{props.dueDate}</div>
//         <div className="col">
//           <button className="btn btn-danger">Delete</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Item;
