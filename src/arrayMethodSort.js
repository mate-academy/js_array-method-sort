'use strict';

/**
 * Implement method Sort
 */
function applyCustomSort() {
  function defaultCompare(a, b) {
    const stringA = String(a);
    const stringB = String(b);

    if (stringA > stringB) {
      return 1;
    }

    if (stringA < stringB) {
      return -1;
    }

    return 0;
  }

  [].__proto__.sort2 = function (compareFunction = defaultCompare) {
    let swapped = true;
    let unsortedLength = this.length;

    do {
      swapped = false;

      for (let i = 1; i < unsortedLength; i++) {
        const a = this[i - 1];
        const b = this[i];

        if (a === b || b === undefined) {
          continue;
        }

        if (a === undefined || compareFunction(a, b) > 0) {
          [this[i - 1], this[i]] = [b, a];
          swapped = true;
        }
      }
      unsortedLength--;
    } while (swapped);

    return this;
  };
}

module.exports = applyCustomSort;
