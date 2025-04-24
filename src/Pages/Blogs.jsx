import React from "react";

const Blogs = () => {
  return (
    <div className="w-10/11 mx-auto flex flex-col justify-center items-center gap-8 my-10">
        <h1 className="text-3xl font-bold text-center m-0">Blogs</h1>
        <p className="text-base text-gray-600 text-center m-0">Let's explore some basic consept </p>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" defaultChecked />
        <div className="collapse-title font-semibold">
        What is useState and how does it work in React?
        </div>
        <div className="collapse-content text-sm">
        useState lets you add and manage a variable in your component that can change.
        When the value changes, React updates the UI automatically.
        </div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
        What is the purpose of useEffect in React?
        </div>
        <div className="collapse-content text-sm">
        useEffect lets you run code when the component loads or updates.
        It's great for fetching data, setting up timers, or watching changes.
        </div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
        What is a custom hook in React and when should you use one?
        </div>
        <div className="collapse-content text-sm">
        A custom hook is a function that uses React hooks inside it.
        Use it when you want to reuse logic between components.
        </div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
        Difference between controlled and uncontrolled components? Which one is better?
        </div>
        <div className="collapse-content text-sm">
        Controlled components use React state to manage input values.
Uncontrolled components use the DOM directly. Controlled is usually better for full control.
        </div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
        Tell us something about useFormStatus()
        </div>
        <div className="collapse-content text-sm">
        useFormStatus is used in React (like in Next.js) to check a form’s state (like submitting or not).
It helps you show loading spinners or disable buttons while a form is sending.
        </div>
      </div>
   
    </div>
  );
};

export default Blogs;
