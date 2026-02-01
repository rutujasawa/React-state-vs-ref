import type { RefObject } from "react";

/**
 * 
 * @param referArray an array of input element references
 */
const handleSubmit = (referArray: RefObject<HTMLInputElement[]>) => {
  // Access the current values of the input elements
  // make an API call or handle the data as needed
    const inputValues = referArray.current.map((input) => input.value);
    console.log(inputValues);
    
};

export { handleSubmit };