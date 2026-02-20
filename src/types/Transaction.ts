export interface Transactions {
    id: number;
    id_transaction: number;
    remark: string;
    date: string;
    incomes: income[];
    benefits: benefit[];
    win_loses: win_lose[];
    comms: comm[];
    balances: balance[];
}
interface income {
    money: number;
    currency: string;
}
interface benefit {
    money: number;
    currency: string;
}
interface win_lose {
    money: number;
    currency: string;
}
interface comm {
    money: number;
    currency: string;
}
interface balance {
    money: number;
    currency: string;
}
