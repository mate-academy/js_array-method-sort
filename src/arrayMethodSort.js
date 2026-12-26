'use strict';

/**
 * Implement method Sort
 */
function applyCustomSort() {
  [].__proto__.sort2 = function (compareFunction) {
    let firstEl;
    let secondEl;

    for (let iter = 0; iter < this.length - 1; iter++) {
      for (let i = 0; i < this.length - 1; i++) {
        firstEl = this[i];
        secondEl = this[i + 1];

        if (
          compareFunction
            ? compareFunction(firstEl, secondEl) > 0
            : String(firstEl) > String(secondEl)
        ) {
          this[i] = secondEl;
          this[i + 1] = firstEl;
        }
      }
    }

    return this;
  };
}

module.exports = applyCustomSort;
