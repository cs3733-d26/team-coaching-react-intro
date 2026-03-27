/* Demo of a simple React component with and without props. */

import type { ReactNode } from "react";

// React components have the same syntax as regular functions
// They MUST have a capital first letter though.
// By convention, we also don't use underscores in component names.
// Components return a ReactNode, but you usually don't add the return type to components because it is inferred.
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
  // Since JS/TS functions can only return one thing, you can wrap multiple components with <>...</>, which is called a fragment.
  return (
    <>
      <SimpleComponent />
      <SimpleComponentWithProps email="wwong2@wpi.edu" username="Wilson Wong" />
    </>
  );
}
