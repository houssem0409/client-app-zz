export interface TransactionsHistoryTypes {
    Amount: number;
    publicKey: string;
    type: "receive" | "send";
    CreationDate: string;
    id: string;
    note?: string;
}