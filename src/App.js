import Counter from "./features/counter/Counter";
import Posts from "./features/posts/Posts";
import Todo from "./features/todo/Todo";

function App() {
  return (
    <div className="App">
      <h1>Learning Redux Toolkit</h1>
      <Counter />
      <Todo />
      <Posts />
    </div>
  );
}

export default App;
