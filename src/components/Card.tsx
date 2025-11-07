import { useDispatch } from "react-redux";
import type { TodoType } from "../types/TodoType";
import Button from "./Button";
import type { AppDispatch } from "../store/store";
import { deleteTodo, updateTodo } from "../store/todo/todosThunks";
import { useState } from "react";

function Card({ id, title }: TodoType) {
  const [editMode, setEditMode] = useState<Boolean>(false);
  const [newTitle, setNewTitle] = useState<string>(title);
  const [validationError, setValidationError] = useState<string>("");
  const dispatch = useDispatch<AppDispatch>();
  const deleteData = () => {
    dispatch(deleteTodo(id));
  };

  const editData = () => {
    // TODO add validation on typing
    if (newTitle.length < 2) {
      setValidationError("Validation Error");
      return;
    }
    dispatch(updateTodo({ id, title: newTitle }));
    setValidationError("");
  };

  return (
    <div
      className="h-full min-h-44 sm:min-h-20 md:min-h-20 w-full
      p-6 bg-white border border-gray-200 rounded-lg shadow-sm
      flex flex-col justify-between"
    >
      {editMode ? (
        <>
          <input
            type="text"
            defaultValue={newTitle}
            className="border border-gray-300 rounded px-2 py-1 w-full"
            onChange={(e) => setNewTitle(e.target.value)}
          />
          {validationError && (
            <p className="text-red-500 text-center mt-1">{validationError}</p>
          )}
        </>
      ) : (
        <h5 className="mb-3 text-xl font-bold text-gray-900 truncate">
          {title}
        </h5>
      )}

      <div className="mt-2 flex justify-between">
        {editMode ? (
          <Button
            clickHandler={editData}
            text="Update"
            additionalClasses="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
          />
        ) : (
          <>
            <Button
              clickHandler={() => setEditMode(!editMode)}
              text="Edit"
              additionalClasses="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
            />
            <Button
              clickHandler={deleteData}
              text="Delete"
              additionalClasses="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Card;
