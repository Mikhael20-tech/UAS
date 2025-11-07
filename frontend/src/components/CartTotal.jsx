import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, getCartAmount } = useContext(ShopContext);

  const cartAmount = getCartAmount();
  const taxRate = 0.1; // 10% PPN
  const taxAmount = cartAmount * taxRate;
  const totalAmount = cartAmount + taxAmount;

  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>

      <div className="flex flex-col gap-2 mt-2 text-sm">
        {/* Subtotal */}
        <div className="flex justify-between">
          <p className="text-lg font-medium">Sub Total</p>
          <p className="text-lg font-medium">{currency(cartAmount)}</p>
        </div>

        <hr />

        {/* PPN */}
        <div className="flex justify-between">
          <p className="text-lg font-medium">PPN (10%)</p>
          <p className="text-lg font-medium">{currency(taxAmount)}</p>
        </div>

        <hr />

        {/* Total */}
        <div className="flex justify-between">
          <p className="text-2xl font-semibold">Total Amount</p>
          <p className="text-2xl font-semibold">{currency(totalAmount)}</p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
