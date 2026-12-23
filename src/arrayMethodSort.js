'use strict';

/**
 * Implement method Sort
 */
function applyCustomSort() {
  [].__proto__.sort2 = function (compareFunction = defaultCompare) {
    for (let i = 0; i < this.length; i++) {
      for (let j = this.length - 1; j > i; j--) {
        if (compareFunction(this[j - 1], this[j]) > 0) {
          [this[j - 1], this[j]] = [this[j], this[j - 1]];
        }
      }
    }

    return this;
  };
}

function defaultCompare(str1, str2) {
  return String(str1) === String(str2)
    ? 0
    : String(str1) > String(str2)
      ? 1
      : -1;
}

module.exports = applyCustomSort;
