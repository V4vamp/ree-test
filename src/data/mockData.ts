export type TransactionStatus = "success" | "failed" | "pending";

export interface Transaction {
  transactionId: string;
  amount: number;
  status: TransactionStatus;
  date: string;
}

export const transactions = [
  {
    transactionId: "TXN-1001",
    amount: 25000,
    status: "success",
    date: "2025-01-01",
  },
  {
    transactionId: "TXN-1002",
    amount: 15000,
    status: "pending",
    date: "2025-01-02",
  },
  {
    transactionId: "TXN-1003",
    amount: 5000,
    status: "failed",
    date: "2025-01-03",
  },
  {
    transactionId: "TXN-1004",
    amount: 32000,
    status: "success",
    date: "2025-01-04",
  },
  {
    transactionId: "TXN-1005",
    amount: 18000,
    status: "success",
    date: "2025-01-05",
  },
  {
    transactionId: "TXN-1006",
    amount: 7000,
    status: "pending",
    date: "2025-01-06",
  },
  {
    transactionId: "TXN-1007",
    amount: 42000,
    status: "success",
    date: "2025-01-07",
  },
  {
    transactionId: "TXN-1008",
    amount: 9500,
    status: "failed",
    date: "2025-01-08",
  },
  {
    transactionId: "TXN-1009",
    amount: 12000,
    status: "success",
    date: "2025-01-09",
  },
  {
    transactionId: "TXN-1010",
    amount: 30000,
    status: "pending",
    date: "2025-01-10",
  },
  {
    transactionId: "TXN-1011",
    amount: 22000,
    status: "success",
    date: "2025-01-11",
  },
  {
    transactionId: "TXN-1012",
    amount: 8000,
    status: "failed",
    date: "2025-01-12",
  },
  {
    transactionId: "TXN-1013",
    amount: 14500,
    status: "success",
    date: "2025-01-13",
  },
  {
    transactionId: "TXN-1014",
    amount: 27000,
    status: "pending",
    date: "2025-01-14",
  },
  {
    transactionId: "TXN-1015",
    amount: 6000,
    status: "failed",
    date: "2025-01-15",
  },
  {
    transactionId: "TXN-1016",
    amount: 35000,
    status: "success",
    date: "2025-01-16",
  },
  {
    transactionId: "TXN-1017",
    amount: 11000,
    status: "success",
    date: "2025-01-17",
  },
  {
    transactionId: "TXN-1018",
    amount: 9000,
    status: "pending",
    date: "2025-01-18",
  },
  {
    transactionId: "TXN-1019",
    amount: 48000,
    status: "success",
    date: "2025-01-19",
  },
  {
    transactionId: "TXN-1020",
    amount: 7500,
    status: "failed",
    date: "2025-01-20",
  },
  {
    transactionId: "TXN-1021",
    amount: 16000,
    status: "success",
    date: "2025-01-21",
  },
  {
    transactionId: "TXN-1022",
    amount: 29000,
    status: "pending",
    date: "2025-01-22",
  },
  {
    transactionId: "TXN-1023",
    amount: 21000,
    status: "success",
    date: "2025-01-23",
  },
  {
    transactionId: "TXN-1024",
    amount: 50000,
    status: "success",
    date: "2025-01-24",
  },
  {
    transactionId: "TXN-1025",
    amount: 10000,
    status: "failed",
    date: "2025-01-25",
  },
];
