import Form from "./components/Form";
import Card from "./components/Card";
import DefaultLayout from "./layouts/DefaultLayout";
import { TailSpin } from "react-loader-spinner";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store/store";
import { fetchTodos } from "./store/todo/todosThunks";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.todosReducer
  );

  useEffect(() => {
    dispatch(fetchTodos());
  }, []);

  return (
    <DefaultLayout>
      <h1 className="text-center text-5xl text-white">Todo App</h1>
      <div className="flex justify-center mt-8">
        <Form />
      </div>
      {loading && (
        <div className="flex justify-center mt-8">
          <TailSpin
            height="80"
            width="80"
            color="#ffffffff"
            ariaLabel="tail-spin-loading"
            radius="1"
          />
        </div>
      )}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
      {!loading && !error && (
        <div
          className="grid gap-6 items-stretch
          [grid-template-columns:repeat(auto-fit,minmax(16rem,1fr))]"
        >
          {data.length === 0 && (
            <p className="text-white text-2xl">No todos available</p>
          )}
          {data.map((item: any) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      )}
    </DefaultLayout>
  );
}

export default App;
