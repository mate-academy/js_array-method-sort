'use strict';

/**
 * @param {number[]} numbers
 */
function applyCustomSort(numbers) {
  numbers.sort2 = function(compareFunction) {
    const values = [];
    let undefinedCount = 0;

    for (let i = 0; i < this.length; i++) {
      if (i in this) {
        if (this[i] === undefined) {
          undefinedCount++;
        } else {
          values.push(this[i]);
        }
      }
    }

    const compare = compareFunction || ((a, b) => {
      const left = String(a);
      const right = String(b);

      if (left < right) {
        return -1;
      }

      return left > right ? 1 : 0;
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
      this[index++] = value;
    }

    for (let i = 0; i < undefinedCount; i++) {
      this[index++] = undefined;
    }

    while (index < this.length) {
      delete this[index++];
    }

    return this;
  };
}

module.exports = applyCustomSort;
