'use strict';

/**
 * @param {number[]} numbers
 */
function applyCustomSort(numbers) {
  numbers.sort = function(compareFn) {
    const values = [];
    let undefinedCount = 0;

    for (let i = 0; i < this.length; i++) {
      if (i in this) {
        if (this[i] === undefined) {
          undefinedCount++;
        } else {
          values[values.length] = this[i];
        }
      }
    }

    const compare = compareFn || ((a, b) => {
      const left = String(a);
      const right = String(b);

      if (left < right) {
        return -1;
      }

      if (left > right) {
        return 1;
      }

      return 0;
    });

    for (let i = 1; i < values.length; i++) {
      const current = values[i];
      let j = i - 1;

      while (j >= 0 && compare(values[j], current) > 0) {
        values[j + 1] = values[j];
        j--;
      }

      values[j + 1] = current;
    }

    let index = 0;

    for (const value of values) {
      this[index] = value;
      index++;
    }

    for (let i = 0; i < undefinedCount; i++) {
      this[index] = undefined;
      index++;
    }

    for (; index < this.length; index++) {
      delete this[index];
    }

    return this;
  };
}

module.exports = applyCustomSort;
