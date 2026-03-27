/* Simple button that increments and displays a counter */

import { useState } from "react";

// This is an example of what NOT to do.
// This component will not work as indented.
export function CounterDemoWrong() {
  let count = 0; // We define a variable with 'let' so we can modify it

  function handleClick() {
    // When the button is clicked, increment the count variable and print it to the console.
    // You can open the console in the browser by right clicking on the screen then pressing the 'inspect element' button.
    // You then have to select the 'console' tab in the inspect element view
    count++;
    console.log("Value of count:", count);
  }

  return (
    <div>
      <p>
        When we click this button, we call the <code>handleClick</code>{" "}
        function, which increments the <code>count</code> variable. <br />
        However, incrementing the <code>count</code> variable does not trigger a
        re-render in the browser. <br />
        If we look in the console though, we can see that the value of{" "}
        <code>count</code> <i>is</i> going up. <br />
        We will need to tell React to trigger a re-render in the browser using
        the <code>useState</code> hook.
      </p>
      <button onClick={handleClick}>{count}</button>
    </div>
  );
}

// This is the correct way to make the counter button using useState
export function CounterDemoCorrect() {
  // useState returns an array.
  // The first element of the array is the value of our state.
  // The second element is a function that we can use to set the value of our state.
  // NEVER directly modify the state variable (the first element of the array) as it can cause bugs and undefined behaviors.
  //
  // useState takes the initial state as an argument and it will infer the type of our state from it.
  // useState is a generic function, so can also explicitly set the type of our state by calling it like so:
  // @example useState<number>(0)
  const [count, setCount] = useState(0);

  function handleClick() {
    // This is incorrect since the ++ operator directly modifies the value of the count variable.
    // setCount(count++);

    // Correct, but we can do better! (see next example)
    setCount(count + 1);
    console.log("Value of count:", count);
  }

  return (
    <div>
      <p>Correct implementation of the counter button</p>
      <button onClick={handleClick}>{count}</button>
    </div>
  );
}

// Why you might get some bugs with useState
export function CounterDemoUseStateGotchas() {
  // Same as last component
  const [count, setCount] = useState(0);

  // This is a bit of a contrived example, but it will demonstrate some bugs and how to get around them
  function handleClick() {
    // One way that we can increment by 2 on every click is by calling setCount twice.
    //    setCount(count + 1);
    //    setCount(count + 1);
    //
    // This will not work since React batches the setCount functions.
    // Let's imagine that the current count was 2, so we expect the count to be 4 when we click the button.
    // However, since the calls to setCount are sent in batches, this is what React really sees:
    //    setCount (2 + 1)
    //    setCount (2 + 1)
    //
    // Clearly, this is not what we indented.
    // To fix this, setCount actually lets us get around this by giving it a function
    // that takes in the previous state as an argument instead of a plain value.
    // Below is the correct way to do this:
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    console.log(count);
  }

  return (
    <div>
      <p>Every click should increment the count by 2</p>
      <button onClick={handleClick}>{count}</button>
    </div>
  );
}
