# React + TypeScript + Vite

By Mina Boktor & Katherine Tse

## Getting Started

When you first make a new project by selecting a Vite project, choosing the react framework, and enabling typescript. You will need to install the dependencies that are listed in the `package.json` file.
To to this, run the following command in the project's root directory:

```bash
npm install
```

Get started by deleting all the contents of the `App.tsx` and `App.css`, and delete the `index.css` file altogether.

### Our App's Entry Point

In the `src` directory, the `main.tsx` file is the entry point to our app.
That file imports the contents of `App.tsx` and renders them on the page.
For today's demo, we will be modifying the contents of the `App.tsx` file.

## Additional Set-Up

Add the following code into `App.css`. We won't need this until part 3, but this will help speed up the demo.

```CSS
input:checked + span {
    text-decoration: line-through;
    color: gray;
}
```

We will be making a few different components to show some key features of react. Below are some starter files that will help streamline the process.

Create a `components` folder and create the following files within it

- `simple-component.tsx`
- `counter-demo.tsx`
- `todo-app-demo.tsx`

Add the following code to `App.tsx`.

```tsx
import { SimpleComponentDemo } from "./components/simple-component";
// import {} from "./components/counter-demo";
// import  from "./components/todo-app-demo";

export default function App() {
  return (
    <div>
      <SimpleComponentDemo />
      {/*<CounterDemo />*/}
      {/*<TodoDemo />*/}
    </div>
  );
}
```

\pagebreak

### Part 1 - Simple Component

We will start by looking at a very simple react component. Add this code to `simple-component.tsx`. Read through the code and then try running it on your machine using `npm run dev`. This will help you understand some of the basics of react components that you will need to follow the demo in class.

```tsx
/* Demo of a simple React component with and without props. */

import type { ReactNode } from "react";

// React components have the same syntax as regular functions
// They MUST have a capital first letter though.
// By convention, we also don't use underscores in component names.
// Components return a ReactNode, but you usually don't add the return type
// to components because it is inferred.
export function SimpleComponent(): ReactNode {
  // You can also return a number, a string, a boolean, or null.
  // @exmaple return 'hello world'
  return <p>Simple Component</p>;
}

// You can pass arguments to components, commonly called 'props'.
// Component props MUST be an object type.
type SimpleComponentProps = {
  username: string;
  email: string;
};

export function SimpleComponentWithProps(props: SimpleComponentProps) {
  return (
    <div>
      <p>Welcome, {props.username}!</p>
      <p>Your email is: {props.email}</p>
    </div>
  );
}

// This is how you use the components within other components
export function SimpleComponentDemo() {
  // Since JS/TS functions can only return one thing,
  // you can wrap multiple components with <>...</>, which is called a fragment.
  return (
    <>
      <SimpleComponent />
      <SimpleComponentWithProps email="wwong2@wpi.edu" username="Wilson Wong" />
    </>
  );
}
```

\pagebreak

### Part 2 - Basic Counter

Next we will make a very simple counter. Add this code to `counter-demo.tsx`.

```tsx
import { useState } from "react";

export function CounterDemo() {

    function handleClick() {

    }

    return ();
}
```

### Part 3 - Todo App

Last, we will take what we just learned to make a simple todo program. Add this code to `todo-app-demo.tsx`.

```tsx
import { useState } from "react";

export default function TodoDemo() {

    function addTodo() {

    }

    function removeTodo() {

    }

    function toggleTodo() {

    }

    return ();
}

function TodoList() {

    return ();

}

function AddTodoForm() {

    return ();

}

```

Once you have reached this line, you are done with set up! We will be filling in all of thees functions during class so stay tuned.
