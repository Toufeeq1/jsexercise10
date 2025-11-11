//@ts-check

// TODO: Create a function that validates user input
// TODO: Create a function that demonstrates multiple error types
// TODO: Create a collection of helper functions for string manipulation
// TODO: Create helper functions for array operations

/**
 * @param {string} input
 * @throws {Error}
 * @returns {string}
 */
const inputValidator = (input) => {
  if (typeof input !== "string") {
    throw new Error("Input must be a string");
  }
  if (input === "") {
    throw new Error("Input cannot be empty");
  }
  return input;
};

/**
 * @param {*} randomInput
 * @returns {string | undefined}
 */
const errorList = (randomInput) => {
  try {
    if (typeof randomInput === "number") {
      /** @type {any} */ (randomInput).toUpperCase();
    }

    if (typeof randomInput === "string" && randomInput.length > 1000) {
      throw new RangeError("String is too long");
    }

    if (randomInput === null) {
      throw new Error("Custom error: null is not allowed");
    }

    return inputValidator(randomInput);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Caught main error:", error.name, error.message);
    } else {
      console.error("Unknown error:", error);
    }
  }
};

const stringHelpers = {
  /**
   * @param {string} str
   * @returns {string}
   */
  reverse(str) {
    inputValidator(str);
    return str.split("").reverse().join("");
  },

  /**
   * @param {string} str
   * @returns {string}
   */
  toTitleCase(str) {
    inputValidator(str);
    return str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  },

  /**
   * @param {string} str
   * @throws {Error}
   * @returns {number}
   */
  countWords(str) {
    inputValidator(str);
    return str.trim().split(/\s+/).length;
  },
};

const arrayHelpers = {
  /**
   * @param {number[]} arr
   * @throws {TypeError}
   * @returns {number}
   */
  sum(arr) {
    if (!Array.isArray(arr)) {
      throw new TypeError("sum() expects an array");
    }
    return arr.reduce((a, b) => a + b, 0);
  },

  /**
   * @param {number[]} arr
   * @throws {TypeError}
   * @returns {number}
   */
  max(arr) {
    if (!Array.isArray(arr)) {
      throw new TypeError("max() expects an array");
    }
    return Math.max(...arr);
  },

  /**
   * @param {number[]} arr
   * @throws {TypeError}
   * @returns {number[]}
   */
  unique(arr) {
    if (!Array.isArray(arr)) {
      throw new TypeError("unique() expects an array");
    }
    return [...new Set(arr)];
  },
};

console.log(inputValidator("hello"));
console.log(errorList("good"));
console.log(errorList(123));
console.log(errorList(null));

console.log(stringHelpers.reverse("abc"));
console.log(stringHelpers.toTitleCase("hello world"));
console.log(stringHelpers.countWords("one two three"));

console.log(arrayHelpers.sum([1, 2, 3]));
console.log(arrayHelpers.max([5, 10, 2]));
console.log(arrayHelpers.unique([1, 2, 1, 3]));
