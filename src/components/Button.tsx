import type { ButtonType } from "../types/ButtonType";

function Button({
  text,
  additionalClasses = '',
  clickHandler,
}: ButtonType) {
  return (
    <button
      onClick={clickHandler}
      className={
        "cursor-pointer px-4 py-2 border rounded-lg hover:text-white transition " +
        additionalClasses
      }
    >
      {text}
    </button>
  );
}

export default Button;
