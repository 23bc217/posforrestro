import React from "react";
import { useQuery } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import { getPayments } from "../../https";
import { formatDateAndTime } from "../../utils";

const Payments = () => {
  const { data: resData, isError, isLoading } = useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      const response = await getPayments();
      return response.data;
    },
  });

  if (isLoading) {
    return <div className="text-white">Loading payments...</div>;
  }

  if (isError) {
    enqueueSnackbar("Failed to load payments!", { variant: "error" });
    return <div className="text-white">Error loading payments</div>;
  }

  return (
    <div className="container mx-auto bg-[#262626] p-4 rounded-lg">
      <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">Payments</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[#f5f5f5]">
          <thead className="bg-[#333] text-[#ababab]">
            <tr>
              <th className="p-3">Payment ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Method</th>
              <th className="p-3">Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {resData?.data.map((payment, index) => (
              <tr
                key={index}
                className="border-b border-gray-600 hover:bg-[#333]"
              >
                <td className="p-4">{payment._id}</td>
                <td className="p-4">{payment.customerDetails?.name}</td>
                <td className="p-4">₹{payment.amount}</td>
                <td className="p-4">{payment.method}</td>
                <td className="p-4">{formatDateAndTime(payment.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
