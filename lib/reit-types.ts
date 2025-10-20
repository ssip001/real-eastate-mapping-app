export interface REITData {
    id: string;
    jrnId: number;
    tseId: string;
    name: string;
    ticker: string;
    reitType: string;
    ipoDate: string;
    fiscalPeriod: string;
    creditRating: string;
    marketCap: string;
    purchasePrice: string;
    bookValue: string;
    appraisalValue: string;
    appraisalVsBv: number;
    navRatio: number;
    dividendYield: string;
    noiYield: string;
    impliedCapRate: string;
    numAssets: number;
    buildingAge: number;
    occupancy: number;
    properties: number;
}

export interface FilterData {
    search: string;
    reitType: string;
    marketCap?: string;
}

export type ViewMode = 'table' | 'cards';

export type REITType = 'Hotel' | 'Office' | 'Diversified' | 'Residential' | 'Logistics' | 'Retail' | 'Healthcare';
