import { getAllTransactionDetails } from "./transaction-mockup-data";
import { PropertyData } from "./map-types";

export interface TransactionItem {
    id: string;
    type: PropertyData['type'];
    imgUrl: string;
    date: string;
    object: string;
    desc: string;
    doesLike: boolean;
}

// Convert transaction details to the format expected by the transactions page
export const latestTransactions: TransactionItem[] = getAllTransactionDetails().map(transaction => ({
    id: transaction.id,
    type: transaction.type,
    imgUrl: transaction.imgUrl,
    date: transaction.date,
    object: transaction.object,
    desc: transaction.desc,
    doesLike: transaction.doesLike,
}));


