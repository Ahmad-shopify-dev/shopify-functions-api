// @ts-check
import { DiscountApplicationStrategy } from "../generated/api";

/**
 * @typedef {import("../generated/api").RunInput} RunInput
 * @typedef {import("../generated/api").FunctionRunResult} FunctionRunResult
 */

/**
 * @type {FunctionRunResult}
 */
const EMPTY_DISCOUNT = {
  discountApplicationStrategy: DiscountApplicationStrategy.First,
  discounts: [],
};

/**
 * @param {RunInput} input
 * @returns {FunctionRunResult}
 */
export function run(input) {
  // const configuration = JSON.parse(
  //   input?.discountNode?.metafield?.value ?? "{}"
  // );

  console.log("WOrking ____ : ", input)

    const cartLines = input.cart.lines;

    let totalQuantityInCart = 0;

    for (const item of cartLines) {
      totalQuantityInCart += item.quantity;
    }

    if (totalQuantityInCart >= 3) {
      const targets = cartLines.map((line) => ({
        productVariant: {
          id: line.merchandise.id,
        },
      }));

      return {
        discounts: [
          {
            targets,
            value: {
              percentage: {
                value: "10.0",
              },
            },
          },
        ],
        discountApplicationStrategy: DiscountApplicationStrategy.First,
      };
    }

    return EMPTY_DISCOUNT;
};