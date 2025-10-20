export interface PropertyTypeDistribution {
    type: string;
    count: number;
    color: string;
}

export interface GeographicalDistribution {
    city: string;
    count: number;
    color: string;
}

export interface REITMockupData {
    jrnId: number;
    tseId: string;
    reitName: string;
    type: string;
    ipoDate: string;
    fiscalPeriod: string;
    creditRating: string;
    marketCap: string;
    purchasePrice: string;
    bookValue: string;
    appraisalValue: string;
    appraisalVsBY: string;
    navRatio: number;
    dividendYield: string;
    noiYield: string;
    numberOfAssets: number;
    buildingAge: string;
    occupancy: string;
    propertyTypeDistribution?: PropertyTypeDistribution[];
    geographicalDistribution?: GeographicalDistribution[];
}

export const reitMockupData: REITMockupData[] = [
    {
        jrnId: 31,
        tseId: "3487",
        reitName: "CRE Logistics REIT, Inc.",
        type: "Logistics",
        ipoDate: "2018/2/7",
        fiscalPeriod: "June / December",
        creditRating: "A+",
        marketCap: "95Bn",
        purchasePrice: "158Bn",
        bookValue: "152Bn",
        appraisalValue: "492Bn",
        appraisalVsBY: "58.7%",
        navRatio: 0.93,
        dividendYield: "3.5%",
        noiYield: "5.6%",
        numberOfAssets: 138,
        buildingAge: "18Yr",
        occupancy: "98.0%"
    },
    {
        jrnId: 32,
        tseId: "3488",
        reitName: "XYMAX REIT Investment Corporation",
        type: "Diversified",
        ipoDate: "2018/2/15",
        fiscalPeriod: "February / August",
        creditRating: "-",
        marketCap: "30Bn",
        purchasePrice: "44Bn",
        bookValue: "45Bn",
        appraisalValue: "489Bn",
        appraisalVsBY: "27.1%",
        navRatio: 0.86,
        dividendYield: "4.4%",
        noiYield: "3.6%",
        numberOfAssets: 11,
        buildingAge: "23Yr",
        occupancy: "99.3%",
        propertyTypeDistribution: [
            { type: "Office", count: 6, color: "#10B981" },
            { type: "Retail", count: 3, color: "#8B5CF6" },
            { type: "Residential", count: 2, color: "#3B82F6" }
        ],
        geographicalDistribution: [
            { city: "Tokyo", count: 8, color: "#2563EB" },
            { city: "Osaka", count: 2, color: "#2563EB" },
            { city: "Nagoya", count: 1, color: "#2563EB" },
            { city: "Other", count: 0, color: "#2563EB" }
        ]
    },
    {
        jrnId: 33,
        tseId: "3492",
        reitName: "Takara Leben Real Estate Investment Corporation",
        type: "Diversified",
        ipoDate: "2018/7/27",
        fiscalPeriod: "February / August",
        creditRating: "A+",
        marketCap: "87Bn",
        purchasePrice: "173Bn",
        bookValue: "176Bn",
        appraisalValue: "627Bn",
        appraisalVsBY: "24.0%",
        navRatio: 0.89,
        dividendYield: "5.4%",
        noiYield: "5.2%",
        numberOfAssets: 110,
        buildingAge: "18Yr",
        occupancy: "96.0%",
        propertyTypeDistribution: [
            { type: "Residential", count: 65, color: "#3B82F6" },
            { type: "Office", count: 25, color: "#10B981" },
            { type: "Retail", count: 15, color: "#8B5CF6" },
            { type: "Logistics", count: 5, color: "#F59E0B" }
        ],
        geographicalDistribution: [
            { city: "Tokyo", count: 70, color: "#2563EB" },
            { city: "Osaka", count: 25, color: "#2563EB" },
            { city: "Nagoya", count: 10, color: "#2563EB" },
            { city: "Other", count: 5, color: "#2563EB" }
        ]
    },
    {
        jrnId: 34,
        tseId: "8951",
        reitName: "Nippon Building Fund Inc.",
        type: "Office",
        ipoDate: "2001/9/10",
        fiscalPeriod: "June / December",
        creditRating: "AA+",
        marketCap: "1,227Bn",
        purchasePrice: "1,476Bn",
        bookValue: "1,370Bn",
        appraisalValue: "1,850Bn",
        appraisalVsBY: "35.0%",
        navRatio: 0.95,
        dividendYield: "3.2%",
        noiYield: "4.1%",
        numberOfAssets: 85,
        buildingAge: "15Yr",
        occupancy: "92.1%"
    },
    {
        jrnId: 35,
        tseId: "8952",
        reitName: "Japan Real Estate Investment Corporation",
        type: "Office",
        ipoDate: "2001/9/10",
        fiscalPeriod: "March / September",
        creditRating: "AA+",
        marketCap: "916Bn",
        purchasePrice: "1,168Bn",
        bookValue: "1,053Bn",
        appraisalValue: "1,420Bn",
        appraisalVsBY: "34.8%",
        navRatio: 0.92,
        dividendYield: "3.4%",
        noiYield: "4.3%",
        numberOfAssets: 72,
        buildingAge: "16Yr",
        occupancy: "91.8%"
    },
    {
        jrnId: 36,
        tseId: "8953",
        reitName: "Japan Retail Fund Investment Corporation",
        type: "Retail",
        ipoDate: "2002/9/10",
        fiscalPeriod: "February / August",
        creditRating: "AA",
        marketCap: "280Bn",
        purchasePrice: "402Bn",
        bookValue: "385Bn",
        appraisalValue: "520Bn",
        appraisalVsBY: "35.1%",
        navRatio: 0.88,
        dividendYield: "4.1%",
        noiYield: "4.4%",
        numberOfAssets: 45,
        buildingAge: "14Yr",
        occupancy: "88.7%"
    },
    {
        jrnId: 37,
        tseId: "8963",
        reitName: "Invincible Investment Corporation",
        type: "Hotel",
        ipoDate: "2007/5/30",
        fiscalPeriod: "December",
        creditRating: "A",
        marketCap: "1,250Bn",
        purchasePrice: "1,680Bn",
        bookValue: "1,520Bn",
        appraisalValue: "2,100Bn",
        appraisalVsBY: "38.2%",
        navRatio: 0.94,
        dividendYield: "4.8%",
        noiYield: "5.1%",
        numberOfAssets: 28,
        buildingAge: "12Yr",
        occupancy: "85.5%"
    },
    {
        jrnId: 38,
        tseId: "3281",
        reitName: "GLP J-REIT",
        type: "Logistics",
        ipoDate: "2012/12/21",
        fiscalPeriod: "March / September",
        creditRating: "AA",
        marketCap: "550Bn",
        purchasePrice: "720Bn",
        bookValue: "680Bn",
        appraisalValue: "950Bn",
        appraisalVsBY: "39.7%",
        navRatio: 0.91,
        dividendYield: "3.8%",
        noiYield: "4.0%",
        numberOfAssets: 95,
        buildingAge: "8Yr",
        occupancy: "99.2%"
    },
    {
        jrnId: 39,
        tseId: "3283",
        reitName: "Nippon Prologis REIT, Inc.",
        type: "Logistics",
        ipoDate: "2014/5/30",
        fiscalPeriod: "February / August",
        creditRating: "AA-",
        marketCap: "680Bn",
        purchasePrice: "890Bn",
        bookValue: "820Bn",
        appraisalValue: "1,150Bn",
        appraisalVsBY: "40.2%",
        navRatio: 0.93,
        dividendYield: "3.7%",
        noiYield: "4.0%",
        numberOfAssets: 120,
        buildingAge: "7Yr",
        occupancy: "98.9%"
    },
    {
        jrnId: 40,
        tseId: "3282",
        reitName: "Mitsubishi Estate REIT Investment Corporation",
        type: "Diversified",
        ipoDate: "2013/3/27",
        fiscalPeriod: "March / September",
        creditRating: "AA+",
        marketCap: "890Bn",
        purchasePrice: "1,120Bn",
        bookValue: "1,050Bn",
        appraisalValue: "1,480Bn",
        appraisalVsBY: "41.0%",
        navRatio: 0.96,
        dividendYield: "3.5%",
        noiYield: "3.8%",
        numberOfAssets: 65,
        buildingAge: "13Yr",
        occupancy: "93.2%"
    },
    {
        jrnId: 41,
        tseId: "3284",
        reitName: "Healthcare REIT Japan",
        type: "Healthcare",
        ipoDate: "2015/8/7",
        fiscalPeriod: "February / August",
        creditRating: "A+",
        marketCap: "320Bn",
        purchasePrice: "420Bn",
        bookValue: "400Bn",
        appraisalValue: "580Bn",
        appraisalVsBY: "45.0%",
        navRatio: 0.89,
        dividendYield: "4.2%",
        noiYield: "4.5%",
        numberOfAssets: 35,
        buildingAge: "10Yr",
        occupancy: "97.1%"
    },
    {
        jrnId: 42,
        tseId: "8964",
        reitName: "Japan Hotel REIT Investment Corporation",
        type: "Hotel",
        ipoDate: "2008/7/30",
        fiscalPeriod: "December",
        creditRating: "A-",
        marketCap: "450Bn",
        purchasePrice: "620Bn",
        bookValue: "580Bn",
        appraisalValue: "780Bn",
        appraisalVsBY: "34.5%",
        navRatio: 0.87,
        dividendYield: "4.5%",
        noiYield: "4.8%",
        numberOfAssets: 22,
        buildingAge: "11Yr",
        occupancy: "82.3%"
    },
    {
        jrnId: 43,
        tseId: "3270",
        reitName: "Japan Residential REIT Investment Corporation",
        type: "Residential",
        ipoDate: "2011/3/30",
        fiscalPeriod: "March / September",
        creditRating: "A",
        marketCap: "380Bn",
        purchasePrice: "520Bn",
        bookValue: "490Bn",
        appraisalValue: "680Bn",
        appraisalVsBY: "38.8%",
        navRatio: 0.90,
        dividendYield: "3.8%",
        noiYield: "4.1%",
        numberOfAssets: 180,
        buildingAge: "9Yr",
        occupancy: "95.6%"
    },
    {
        jrnId: 44,
        tseId: "3269",
        reitName: "Advance Residence Investment Corporation",
        type: "Residential",
        ipoDate: "2006/11/10",
        fiscalPeriod: "November / May",
        creditRating: "AA-",
        marketCap: "480Bn",
        purchasePrice: "650Bn",
        bookValue: "610Bn",
        appraisalValue: "820Bn",
        appraisalVsBY: "34.4%",
        navRatio: 0.92,
        dividendYield: "3.6%",
        noiYield: "3.8%",
        numberOfAssets: 220,
        buildingAge: "12Yr",
        occupancy: "96.8%"
    },
    {
        jrnId: 45,
        tseId: "8972",
        reitName: "Kenedix Office Investment Corporation",
        type: "Office",
        ipoDate: "2004/8/10",
        fiscalPeriod: "February / August",
        creditRating: "A+",
        marketCap: "190Bn",
        purchasePrice: "280Bn",
        bookValue: "260Bn",
        appraisalValue: "350Bn",
        appraisalVsBY: "34.6%",
        navRatio: 0.85,
        dividendYield: "3.9%",
        noiYield: "4.2%",
        numberOfAssets: 38,
        buildingAge: "17Yr",
        occupancy: "94.3%"
    }
];
