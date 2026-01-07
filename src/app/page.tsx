"use client";

import Pagination from "@/components/pagination";
import { Transaction, transactions } from "@/data/mockData";
import { useState, useMemo } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [statusFilter, setStatusFilter] = useState<string>("all");

  

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const filteredTransactions = useMemo(() => {
    if (statusFilter === "all") return transactions;
    return transactions.filter((tx) => tx.status === statusFilter);
  }, [statusFilter]);

  const totalItems = filteredTransactions.length;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = filteredTransactions.slice(indexOfFirstItem, indexOfLastItem);

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const columns: { label: string; key: keyof Transaction }[] = [
    { label: "Transaction ID", key: "transactionId" },
    { label: "Amount", key: "amount" },
    { label: "Date", key: "date" },
    { label: "Status", key: "status" },
  ];

  if (!transactions) return <p>No transactions found.</p>;
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col gap-4 items-center py-12 px-16 bg-white">
        <div className="w-full flex justify-start text-3xl text-[#111] font-bold">
          <h2>Transactions</h2>
        </div>
        <div className="flex gap-2">
          {["all", "success", "pending", "failed"].map((status) => (
            <button
              key={status}
              onClick={() => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-md capitalize text-sm font-medium transition ${
                statusFilter === status
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="w-full overflow-y-scroll">
          <table className="w-full hidden lg:flex flex-col border-collapse text-left font-inter lg:text-[14px]">
            <thead className="w-full">
              <tr className="flex w-full text-[#5A5A65] border-b border-[#E5E9EB] uppercase font-normal">
                {columns.map((item) => (
                  <th
                    key={item.key}
                    className="w-[25%] flex items-center gap-1 font-normal pb-1 text-[12px]"
                  >
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="w-full">
              {currentData.map((txn, index) => (
                <tr
                  key={index}
                  className="w-full flex border-b border-[#E5E9EB] text-[12px] text-[#212121] hover:bg-[#F6F8F9] cursor-pointer"
                >
                  <td className="w-1/4 py-3 px-1 text-[12px]">
                    {txn.transactionId}
                  </td>
                  <td className="w-1/4 py-3 text-[12px]">
                    {formatNaira(txn.amount)}
                  </td>
                  <td className="w-1/4 py-3">{txn.date} </td>
                  <td className="w-1/4 py-3 text-[12px]">
                    <span
                      className={`px-2 py-1 rounded-[4px] uppercase text-[10px] lg:text-[10px] font-medium ${
                        txn.status === "success"
                          ? "bg-[#E6F4EA] text-[#34A853]"
                          : txn.status === "pending"
                          ? "bg-[#FFF4E5] text-[#FB8C00]"
                          : "bg-[#FDEDED] text-[#EA4335]"
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="block lg:hidden space-y-4">
            {currentData.map((txn, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow border border-[#E5E9EB] p-3 text-sm text-[#212121]"
              >
                <div className="flex justify-between">
                  <span className="font-medium">{txn.transactionId}</span>
                  <span
                    className={`px-2 py-1 rounded-[4px] uppercase text-[10px] font-medium ${
                      txn.status === "success"
                        ? "bg-[#E6F4EA] text-[#34A853]"
                        : txn.status === "pending"
                        ? "bg-[#FFF4E5] text-[#FB8C00]"
                        : "bg-[#FDEDED] text-[#EA4335]"
                    }`}
                  >
                    {txn.status}
                  </span>
                </div>
                <div className="mt-2 text-gray-600">
                  <p>Date: {txn.date}</p>
                  <p>Amount: {formatNaira(txn.amount)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={
          handlePageChange}
        />
      </main>
    </div>
  );
}
