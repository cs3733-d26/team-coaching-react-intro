import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

// global id counter
let id = 0;

export default function TodoDemo() {
  // where all todos are stored
  const [todos, setTodos] = useState<Todo[]>([]);

  // function to add a new todo to our state
  function addTodo(text: string) {
    const newTodo = {
      id: ++id, // Make sure every new todo has a unique id. Normally, you would get this from your database
      text, // The contents of the todo. This syntax is the same as doing 'text: text'.
      done: false, // Initialize to being uncomplete
    };

    // '...' is the spread syntax. This is how we append an object to the end of the list.
    setTodos((prev) => [...prev, newTodo]);
  }

  // function to remove a todo (given a todo id) from the list of todos.
  function removeTodo(id: number) {
    // We use the filter method to keep all todos which do not match the given id.
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // function to toggle the 'done' boolean field on a todo given a todo id.
  function toggleTodo(id: number) {
    // loop over all previous todos and return a new array
    setTodos((prev) =>
      prev.map(
        (todo) =>
          todo.id === id // If this is the given todo
            ? { ...todo, done: !todo.done } // flip done
            : todo, // otherwise, keep the todo the same
      ),
    );
  }

  return (
    <div>
      <AddTodoForm onSubmit={addTodo} />
      <TodoList todos={todos} deleteTodo={removeTodo} toggleDone={toggleTodo} />
    </div>
  );
}

type TodoListProps = {
  todos: Todo[]; // list of todos to display
  toggleDone: (id: number) => void; // call back function
  deleteTodo: (id: number) => void; // call back function
};

function TodoList({ todos, deleteTodo, toggleDone }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo) => (
        // when we map over an array, we need to add the key property
        <li key={todo.id}>
          {/* label makes it so if we press on the todo text, it will also check the checkbox*/}
          <label>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleDone(todo.id)}
            />
            <span>{todo.text}</span>
          </label>{" "}
          <button onClick={() => deleteTodo(todo.id)}>delete</button>
        </li>
      ))}
    </ul>
  );
}

type AddTodoFormProps = {
  onSubmit: (val: string) => void;
};

function AddTodoForm({ onSubmit }: AddTodoFormProps) {
  const [value, setValue] = useState("");

  // We use a form for correct semantic meaning in our markup.
  // It also makes it so if we press the enter key inside the input box,
  // it will submit the form for us without having to click the button.
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault(); // the default behavior is to refresh the page when a form submits, which we usually don't want.
        if (value.trim().length < 1) return; // Do not allow a todo with no text
        onSubmit(value); // callback function from props
        setValue(""); // empty the input field after submitting
      }}
    >
      <input
        type="text"
        placeholder="Clean the fridge..."
        value={value} // we set the value of the input box to our state. This makes this a controlled component
        onChange={(e) => setValue(e.target.value)} // e.target.value contains the contents of the input field
      />
      <button type="submit">Add</button>
    </form>
  );
}
