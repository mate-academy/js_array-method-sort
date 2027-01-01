'use strict';

/**
 * Implement method Sort
 */
function applyCustomSort() {
  [].__proto__.sort2 = function (compareFunction) {
    let swapFlag = true;

    if (compareFunction) {
      do {
        swapFlag = false;

        for (let i = 0; i < this.length - 1; i++) {
          if (compareFunction(this[i], this[i + 1]) > 0) {
            const left = this[i + 1];
            const right = this[i];
            const temp = right;

            this[i] = left;
            this[i + 1] = temp;
            swapFlag = true;
          }
        }
      } while (swapFlag);
    } else {
      do {
        swapFlag = false;

        for (let i = 0; i < this.length - 1; i++) {
          if (String(this[i]) > String(this[i + 1])) {
            const left = this[i + 1];
            const right = this[i];
            const temp = right;

            this[i] = left;
            this[i + 1] = temp;
            swapFlag = true;
          }
        }
      } while (swapFlag);
    }

    return this;
  };
}

module.exports = applyCustomSort;
