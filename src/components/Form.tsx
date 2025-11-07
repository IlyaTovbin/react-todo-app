import { useState } from "react";
import Button from "./Button";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addTodo } from "../store/todo/todosThunks";

function Form() {
  const [value, setValue] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();
  const storeData = () => {
    // TODO add validation on typing
    if (value.length < 2) {
      setValidationError('Validation Error');
      return;
    }
    setValidationError('');
    dispatch(addTodo(value));
    setValue('');
  }
  return (
    <div className="w-full md:max-w-md">
      <div className="flex flex-col md:flex-row items-center py-2">
        <input
          className="text-white appearance-none bg-transparent border-b border-white w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none my-4 text-2xl"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        {validationError && (<p className="text-red-500 text-center mt-1">{validationError}</p>)}
        <Button clickHandler={storeData} text={'Add'} additionalClasses={"border-white text-white hover:bg-sky-700"} />
      </div>
    </div>
  );
}

export default Form;
