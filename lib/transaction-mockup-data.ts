import { PropertyData } from './map-types';

export interface TransactionDetail {
  id: string;
  type: PropertyData['type'];
  object: string;
  desc: string;
  date: string;
  imgUrl: string;
  doesLike: boolean;
  
  // Transaction specific details
  transactionDate: string;
  prefecture: string;
  transactionValue: string;
  valuePerTsubo: string;
  appraisalNOIYield: string;
  
  // Property details
  propertyName: string;
  propertyNameJP?: string;
  yearBuilt: string;
  floors: string;
  landArea: string;
  gba: string;
  nra: string;
  units: string;
  occupancy: string;
  location: {
    address: string;
    addressJP: string;
    nearestStation: string;
    nearestStationJP: string;
  };
  
  // REIT details
  reitName: string;
  reitTicker: string;
  yearAcquired: string;
  acquisitionValue: string;
  valuePerNRA: string;
  noiYield: string;
  noiAtAcquisition: string;
  latestAppraisalValue: string;
  appraisalValuePerNRA: string;
  appraisalDate: string;
  ltmNOI: string;
  
  // News article content
  newsArticle: {
    title: string;
    summary: string;
    content: string;
    author: string;
    publishDate: string;
    tags: string[];
  };
}

export const transactionDetails: TransactionDetail[] = [
  {
    id: "1",
    type: "Office",
    object: "Roppongi Hills Mori Tower",
    desc: "Major office acquisition in Tokyo's prime business district",
    date: "2025-06-15",
    imgUrl: "/assets/img/transaction/office.png",
    doesLike: false,
    
    transactionDate: "15 June 2025",
    prefecture: "Tokyo",
    transactionValue: "¥85Bn",
    valuePerTsubo: "¥1.31M",
    appraisalNOIYield: "3.5%",
    
    propertyName: "Roppongi Hills Mori Tower",
    propertyNameJP: "六本木ヒルズ森タワー",
    yearBuilt: "15 February 2003",
    floors: "54F / B6F",
    landArea: "1,252.4 tsubo",
    gba: "3,914.7 tsubo",
    nra: "2,346.6 tsubo",
    units: "45 units",
    occupancy: "98%",
    location: {
      address: "Tokyo-to, Minato-ku, Roppongi 6-10-1",
      addressJP: "東京都港区六本木6-10-1",
      nearestStation: "3-minute walk from Roppongi Station",
      nearestStationJP: "六本木駅"
    },
    
    reitName: "Mori Hills REIT",
    reitTicker: "8952",
    yearAcquired: "15 June 2025",
    acquisitionValue: "¥85Bn",
    valuePerNRA: "¥1.4mm",
    noiYield: "3.5%",
    noiAtAcquisition: "¥821mm",
    latestAppraisalValue: "¥90Bn",
    appraisalValuePerNRA: "¥4.69M per tsubo",
    appraisalDate: "30 June 2025",
    ltmNOI: "¥821mm",
    
    newsArticle: {
      title: "Mori Hills REIT Acquires Iconic Roppongi Hills Tower in ¥85 Billion Deal",
      summary: "Mori Hills REIT has successfully acquired the landmark Roppongi Hills Mori Tower, marking one of the largest office transactions in Tokyo this year.",
      content: `Mori Hills REIT Investment Corporation (8952) announced today the acquisition of the iconic Roppongi Hills Mori Tower for ¥85 billion, representing one of the most significant office transactions in Tokyo's prime business district this year.

The 54-story tower, completed in 2003, stands as a symbol of Tokyo's modern skyline and serves as the headquarters for numerous multinational corporations. The property boasts exceptional connectivity with direct access to Roppongi Station and features state-of-the-art facilities that meet the highest international standards.

"This acquisition aligns perfectly with our strategy to build a high-quality portfolio of premium office assets in prime locations," said the CEO of Mori Hills REIT. "Roppongi Hills Mori Tower represents the gold standard in Japanese office real estate, and we are excited to add this landmark property to our portfolio."

The transaction reflects a yield of 3.5% based on the current NOI, which is in line with market expectations for premium office assets in Tokyo's central business districts. The property's strong tenant roster and long-term lease agreements provide stable cash flow and growth potential.

Market analysts view this transaction as a positive indicator of the continued strength of Tokyo's office market, particularly for premium assets in prime locations. The deal demonstrates strong investor confidence in Japan's real estate market despite global economic uncertainties.`,
      author: "Real Estate Japan",
      publishDate: "2025-06-15",
      tags: ["Office", "Tokyo", "Premium", "Landmark"]
    }
  },
  {
    id: "2",
    type: "Residential",
    object: "Lucid Square Funaba",
    desc: "Residential complex acquisition in Chiba prefecture",
    date: "2025-06-10",
    imgUrl: "/assets/img/transaction/residential.png",
    doesLike: true,
    
    transactionDate: "10 June 2025",
    prefecture: "Chiba",
    transactionValue: "¥45Bn",
    valuePerTsubo: "¥890K",
    appraisalNOIYield: "4.2%",
    
    propertyName: "Lucid Square Funaba",
    propertyNameJP: "ルーシッドスクエア船場",
    yearBuilt: "15 February 2019",
    floors: "10F / B2F",
    landArea: "252.4tb (834.4sqm)",
    gba: "1,914.7tb (6,329.6sqm)",
    nra: "1,346.6tsubo",
    units: "25 units",
    occupancy: "100%",
    location: {
      address: "Chiba-ken, Chiba-shi, Funaba-cho 7-20",
      addressJP: "千葉県千葉市船場町7-20",
      nearestStation: "5-minute walk from Funaba Station",
      nearestStationJP: "船場駅"
    },
    
    reitName: "Nippon Building Fund",
    reitTicker: "8951",
    yearAcquired: "10 June 2025",
    acquisitionValue: "¥45Bn",
    valuePerNRA: "¥1.2mm",
    noiYield: "4.2%",
    noiAtAcquisition: "¥450mm",
    latestAppraisalValue: "¥48Bn",
    appraisalValuePerNRA: "¥3.2M per tsubo",
    appraisalDate: "25 June 2025",
    ltmNOI: "¥450mm",
    
    newsArticle: {
      title: "Nippon Building Fund Expands Residential Portfolio with Chiba Acquisition",
      summary: "Nippon Building Fund has acquired a modern residential complex in Chiba, strengthening its presence in the Greater Tokyo area.",
      content: `Nippon Building Fund Investment Corporation (8951) has announced the acquisition of Lucid Square Funaba, a modern residential complex in Chiba prefecture, for ¥45 billion. This strategic acquisition expands the REIT's residential portfolio in the Greater Tokyo area.

The property, completed in 2019, features 25 high-quality residential units with modern amenities and excellent accessibility to central Tokyo. The complex has maintained 100% occupancy since completion, demonstrating strong demand for quality residential properties in the area.

"The acquisition of Lucid Square Funaba represents our continued focus on high-quality residential assets in strategic locations," stated the fund manager. "This property offers excellent connectivity to Tokyo while providing residents with a premium living environment."

The transaction yields 4.2% based on current NOI, reflecting the strong performance of residential assets in the Greater Tokyo area. The property's modern design and amenities position it well for continued strong performance in the competitive residential market.

This acquisition follows Nippon Building Fund's strategy of building a diversified portfolio of high-quality real estate assets across different property types and locations.`,
      author: "Japan REIT News",
      publishDate: "2025-06-10",
      tags: ["Residential", "Chiba", "Modern", "Greater Tokyo"]
    }
  },
  {
    id: "3",
    type: "Logistics",
    object: "Shibaura Logistics Center",
    desc: "Strategic logistics facility acquisition in Tokyo Bay area",
    date: "2025-06-05",
    imgUrl: "/assets/img/transaction/logistics.png",
    doesLike: false,
    
    transactionDate: "5 June 2025",
    prefecture: "Tokyo",
    transactionValue: "¥32Bn",
    valuePerTsubo: "¥650K",
    appraisalNOIYield: "5.1%",
    
    propertyName: "Shibaura Logistics Center",
    propertyNameJP: "芝浦物流センター",
    yearBuilt: "20 March 2020",
    floors: "8F / B1F",
    landArea: "1,850.2tb (6,115.7sqm)",
    gba: "4,250.8tb (14,053.9sqm)",
    nra: "3,890.5tsubo",
    units: "12 units",
    occupancy: "95%",
    location: {
      address: "Tokyo-to, Minato-ku, Shibaura 4-15-8",
      addressJP: "東京都港区芝浦4-15-8",
      nearestStation: "8-minute walk from Shibaura-futō Station",
      nearestStationJP: "芝浦ふ頭駅"
    },
    
    reitName: "Japan Logistics Fund",
    reitTicker: "8967",
    yearAcquired: "5 June 2025",
    acquisitionValue: "¥32Bn",
    valuePerNRA: "¥820K",
    noiYield: "5.1%",
    noiAtAcquisition: "¥380mm",
    latestAppraisalValue: "¥34Bn",
    appraisalValuePerNRA: "¥2.8M per tsubo",
    appraisalDate: "20 June 2025",
    ltmNOI: "¥380mm",
    
    newsArticle: {
      title: "Japan Logistics Fund Acquires Prime Tokyo Bay Logistics Facility",
      summary: "Japan Logistics Fund has secured a strategic logistics center in Tokyo Bay, capitalizing on the growing e-commerce demand.",
      content: `Japan Logistics Fund Investment Corporation (8967) has completed the acquisition of Shibaura Logistics Center for ¥32 billion, marking a significant addition to its logistics portfolio in the Tokyo Bay area.

The facility, completed in 2020, is strategically located near Tokyo Bay with excellent access to major transportation networks. The property features modern logistics infrastructure designed to meet the evolving needs of e-commerce and distribution companies.

"This acquisition strengthens our position in the rapidly growing logistics sector," commented the fund's investment director. "The property's strategic location and modern facilities make it highly attractive to logistics operators serving the Greater Tokyo area."

The transaction reflects a yield of 5.1%, which is competitive for logistics assets in prime locations. The property's high occupancy rate of 95% demonstrates strong demand for quality logistics facilities in the Tokyo Bay area.

The acquisition aligns with Japan Logistics Fund's strategy of building a portfolio of high-quality logistics assets in strategic locations across Japan. The growing e-commerce sector continues to drive demand for modern logistics facilities.`,
      author: "Logistics Japan",
      publishDate: "2025-06-05",
      tags: ["Logistics", "Tokyo Bay", "E-commerce", "Strategic"]
    }
  },
  {
    id: "4",
    type: "Hotel",
    object: "Ginza Luxury Hotel & Spa",
    desc: "Premium hotel acquisition in Tokyo's prestigious Ginza district",
    date: "2025-05-28",
    imgUrl: "/assets/img/transaction/office.png",
    doesLike: true,
    
    transactionDate: "28 May 2025",
    prefecture: "Tokyo",
    transactionValue: "¥68Bn",
    valuePerTsubo: "¥2.1M",
    appraisalNOIYield: "3.8%",
    
    propertyName: "Ginza Luxury Hotel & Spa",
    propertyNameJP: "銀座ラグジュアリーホテル＆スパ",
    yearBuilt: "10 December 2018",
    floors: "25F / B3F",
    landArea: "850.3tb (2,810.5sqm)",
    gba: "2,450.8tb (8,100.1sqm)",
    nra: "1,890.5tsubo",
    units: "180 rooms",
    occupancy: "92%",
    location: {
      address: "Tokyo-to, Chuo-ku, Ginza 4-12-15",
      addressJP: "東京都中央区銀座4-12-15",
      nearestStation: "2-minute walk from Ginza Station",
      nearestStationJP: "銀座駅"
    },
    
    reitName: "Japan Hotel REIT",
    reitTicker: "8985",
    yearAcquired: "28 May 2025",
    acquisitionValue: "¥68Bn",
    valuePerNRA: "¥1.8mm",
    noiYield: "3.8%",
    noiAtAcquisition: "¥620mm",
    latestAppraisalValue: "¥72Bn",
    appraisalValuePerNRA: "¥5.2M per tsubo",
    appraisalDate: "15 June 2025",
    ltmNOI: "¥620mm",
    
    newsArticle: {
      title: "Japan Hotel REIT Secures Premium Ginza Property in ¥68 Billion Transaction",
      summary: "Japan Hotel REIT has acquired a luxury hotel in Tokyo's prestigious Ginza district, expanding its portfolio of high-end hospitality assets.",
      content: `Japan Hotel REIT Investment Corporation (8985) has announced the acquisition of Ginza Luxury Hotel & Spa for ¥68 billion, marking a significant addition to its portfolio of premium hospitality assets in Tokyo's most prestigious district.

The 25-story luxury hotel, completed in 2018, features 180 meticulously designed rooms and suites, along with world-class dining facilities, a spa, and conference rooms. The property is strategically located in the heart of Ginza, Tokyo's premier shopping and entertainment district, offering guests unparalleled access to luxury retail, fine dining, and cultural attractions.

"This acquisition represents a milestone in our strategy to build a portfolio of premium hospitality assets in Japan's most desirable locations," stated the fund's CEO. "Ginza Luxury Hotel & Spa perfectly complements our existing portfolio and strengthens our position in the luxury hospitality segment."

The transaction reflects a yield of 3.8%, which is competitive for premium hotel assets in prime locations. The property's strong performance, with 92% occupancy, demonstrates the resilience of the luxury hospitality market in Tokyo.

Market analysts note that this transaction highlights the continued strength of the Japanese hospitality sector, particularly in premium segments. The acquisition comes at a time when international tourism to Japan is showing strong recovery, with luxury travelers increasingly seeking authentic Japanese hospitality experiences.`,
      author: "Hospitality Japan",
      publishDate: "2025-05-28",
      tags: ["Hotel", "Ginza", "Luxury", "Hospitality"]
    }
  },
  {
    id: "5",
    type: "Retail",
    object: "Shibuya Scramble Square Mall",
    desc: "Major retail complex acquisition in Tokyo's bustling Shibuya district",
    date: "2025-05-20",
    imgUrl: "/assets/img/transaction/residential.png",
    doesLike: false,
    
    transactionDate: "20 May 2025",
    prefecture: "Tokyo",
    transactionValue: "¥95Bn",
    valuePerTsubo: "¥1.8M",
    appraisalNOIYield: "4.1%",
    
    propertyName: "Shibuya Scramble Square Mall",
    propertyNameJP: "渋谷スクランブルスクエア",
    yearBuilt: "5 November 2019",
    floors: "47F / B6F",
    landArea: "1,450.2tsubo",
    gba: "5,250.8tsubo",
    nra: "3,890.5tsubo",
    units: "280 shops",
    occupancy: "96%",
    location: {
      address: "Tokyo-to, Shibuya-ku, Shibuya 2-24-12",
      addressJP: "東京都渋谷区渋谷2-24-12",
      nearestStation: "Direct access from Shibuya Station",
      nearestStationJP: "渋谷駅"
    },
    
    reitName: "Japan Retail REIT",
    reitTicker: "8953",
    yearAcquired: "20 May 2025",
    acquisitionValue: "¥95Bn",
    valuePerNRA: "¥2.4mm",
    noiYield: "4.1%",
    noiAtAcquisition: "¥780mm",
    latestAppraisalValue: "¥100Bn",
    appraisalValuePerNRA: "¥6.8M per tsubo",
    appraisalDate: "10 June 2025",
    ltmNOI: "¥780mm",
    
    newsArticle: {
      title: "Japan Retail REIT Acquires Iconic Shibuya Scramble Square in ¥95 Billion Deal",
      summary: "Japan Retail REIT has secured one of Tokyo's most iconic retail destinations, marking a major milestone in the Japanese retail real estate market.",
      content: `Japan Retail REIT Investment Corporation (8953) has completed the acquisition of Shibuya Scramble Square Mall for ¥95 billion, representing one of the largest retail transactions in Japan this year. This landmark acquisition secures one of Tokyo's most iconic retail destinations.

The 47-story complex, completed in 2019, features 280 retail outlets across multiple floors, including international luxury brands, popular Japanese retailers, and unique dining experiences. The property is directly connected to Shibuya Station, one of Tokyo's busiest transportation hubs, ensuring exceptional foot traffic and accessibility.

"This acquisition represents a once-in-a-generation opportunity to own one of Japan's most prestigious retail assets," commented the fund's investment director. "Shibuya Scramble Square is not just a shopping destination; it's a cultural landmark that embodies the energy and innovation of modern Tokyo."

The transaction yields 4.1% based on current NOI, reflecting the strong performance of premium retail assets in prime locations. The property's exceptional occupancy rate of 96% demonstrates the continued strength of the Japanese retail market, particularly in experiential retail formats.

Industry experts view this transaction as a positive indicator of the retail sector's recovery and the continued appeal of Japanese retail assets to both domestic and international investors. The acquisition highlights the resilience of premium retail properties in major urban centers.`,
      author: "Retail Japan",
      publishDate: "2025-05-20",
      tags: ["Retail", "Shibuya", "Iconic", "Premium"]
    }
  },
  {
    id: "6",
    type: "Office",
    object: "Marunouchi Park Building",
    desc: "Grade A office tower acquisition in Tokyo's financial district",
    date: "2025-05-15",
    imgUrl: "/assets/img/transaction/office.png",
    doesLike: true,
    
    transactionDate: "15 May 2025",
    prefecture: "Tokyo",
    transactionValue: "¥78Bn",
    valuePerTsubo: "¥1.45M",
    appraisalNOIYield: "3.6%",
    
    propertyName: "Marunouchi Park Building",
    propertyNameJP: "丸の内パークビル",
    yearBuilt: "20 March 2009",
    floors: "34F / B4F",
    landArea: "1,150.4tsubo",
    gba: "3,250.8tsubo",
    nra: "2,190.5tsubo",
    units: "38 units",
    occupancy: "97%",
    location: {
      address: "Tokyo-to, Chiyoda-ku, Marunouchi 2-6-1",
      addressJP: "東京都千代田区丸の内2-6-1",
      nearestStation: "1-minute walk from Tokyo Station",
      nearestStationJP: "東京駅"
    },
    
    reitName: "Mitsui Fudosan REIT",
    reitTicker: "8961",
    yearAcquired: "15 May 2025",
    acquisitionValue: "¥78Bn",
    valuePerNRA: "¥1.6mm",
    noiYield: "3.6%",
    noiAtAcquisition: "¥700mm",
    latestAppraisalValue: "¥82Bn",
    appraisalValuePerNRA: "¥4.2M per tsubo",
    appraisalDate: "5 June 2025",
    ltmNOI: "¥700mm",
    
    newsArticle: {
      title: "Mitsui Fudosan REIT Strengthens Portfolio with Marunouchi Acquisition",
      summary: "Mitsui Fudosan REIT has acquired a premium office tower in Tokyo's prestigious Marunouchi district, enhancing its position in the Grade A office market.",
      content: `Mitsui Fudosan REIT Investment Corporation (8961) has announced the acquisition of Marunouchi Park Building for ¥78 billion, further strengthening its portfolio of premium office assets in Tokyo's prestigious Marunouchi district.

The 34-story Grade A office tower, completed in 2009, is strategically located in the heart of Tokyo's financial district, offering tenants exceptional connectivity and prestigious business addresses. The property features state-of-the-art facilities, including advanced security systems, high-speed internet infrastructure, and premium tenant amenities.

"This acquisition aligns perfectly with our strategy to build a portfolio of high-quality office assets in prime business districts," stated the fund's CEO. "Marunouchi Park Building represents the gold standard in Japanese office real estate and will provide stable, long-term returns for our investors."

The transaction reflects a yield of 3.6%, which is in line with market expectations for premium office assets in Tokyo's central business districts. The property's exceptional occupancy rate of 97% demonstrates strong tenant demand and the continued appeal of prime office locations.

Market analysts note that this transaction highlights the continued strength of Tokyo's office market, particularly for Grade A properties in prime locations. The acquisition comes at a time when Japanese companies are increasingly seeking high-quality office spaces that support modern work environments and sustainability initiatives.`,
      author: "Office Japan",
      publishDate: "2025-05-15",
      tags: ["Office", "Marunouchi", "Grade A", "Financial District"]
    }
  },
  {
    id: "7",
    type: "Residential",
    object: "Azabu Juban Premium Residences",
    desc: "Luxury residential complex acquisition in Tokyo's upscale Azabu district",
    date: "2025-05-10",
    imgUrl: "/assets/img/transaction/residential.png",
    doesLike: true,
    
    transactionDate: "10 May 2025",
    prefecture: "Tokyo",
    transactionValue: "¥52Bn",
    valuePerTsubo: "¥1.2M",
    appraisalNOIYield: "4.5%",
    
    propertyName: "Azabu Juban Premium Residences",
    propertyNameJP: "麻布十番プレミアムレジデンス",
    yearBuilt: "15 August 2020",
    floors: "18F / B2F",
    landArea: "680.4tsubo",
    gba: "2,150.8tsubo",
    nra: "1,590.5tsubo",
    units: "42 units",
    occupancy: "100%",
    location: {
      address: "Tokyo-to, Minato-ku, Azabu-Juban 3-8-12",
      addressJP: "東京都港区麻布十番3-8-12",
      nearestStation: "3-minute walk from Azabu-Juban Station",
      nearestStationJP: "麻布十番駅"
    },
    
    reitName: "Japan Residential REIT",
    reitTicker: "8962",
    yearAcquired: "10 May 2025",
    acquisitionValue: "¥52Bn",
    valuePerNRA: "¥1.4mm",
    noiYield: "4.5%",
    noiAtAcquisition: "¥470mm",
    latestAppraisalValue: "¥55Bn",
    appraisalValuePerNRA: "¥3.8M per tsubo",
    appraisalDate: "1 June 2025",
    ltmNOI: "¥470mm",
    
    newsArticle: {
      title: "Japan Residential REIT Acquires Luxury Azabu Property in ¥52 Billion Deal",
      summary: "Japan Residential REIT has secured a premium residential complex in Tokyo's prestigious Azabu district, expanding its luxury residential portfolio.",
      content: `Japan Residential REIT Investment Corporation (8962) has announced the acquisition of Azabu Juban Premium Residences for ¥52 billion, marking a significant addition to its portfolio of luxury residential assets in Tokyo's most desirable neighborhoods.

The 18-story luxury residential complex, completed in 2020, features 42 meticulously designed apartments ranging from spacious two-bedroom units to exclusive penthouse suites. The property offers residents world-class amenities including a private gym, spa facilities, concierge services, and secure parking.

"This acquisition represents our continued focus on premium residential assets in Tokyo's most prestigious locations," stated the fund's investment director. "Azabu Juban Premium Residences perfectly complements our existing portfolio and meets the growing demand for luxury residential properties in central Tokyo."

The transaction yields 4.5% based on current NOI, reflecting the strong performance of luxury residential assets in prime locations. The property's perfect occupancy rate of 100% demonstrates the continued appeal of premium residential properties in Tokyo's most desirable neighborhoods.

Industry experts note that this transaction highlights the resilience of the luxury residential market in Tokyo, particularly in neighborhoods like Azabu that offer proximity to international schools, embassies, and premium retail and dining options. The acquisition comes at a time when both domestic and international residents are increasingly seeking high-quality residential properties in central Tokyo.`,
      author: "Residential Japan",
      publishDate: "2025-05-10",
      tags: ["Residential", "Azabu", "Luxury", "Premium"]
    }
  },
  {
    id: "8",
    type: "Logistics",
    object: "Kawasaki Distribution Hub",
    desc: "Modern logistics facility acquisition in Kanagawa prefecture",
    date: "2025-05-05",
    imgUrl: "/assets/img/transaction/logistics.png",
    doesLike: false,
    
    transactionDate: "5 May 2025",
    prefecture: "Kanagawa",
    transactionValue: "¥28Bn",
    valuePerTsubo: "¥580K",
    appraisalNOIYield: "5.3%",
    
    propertyName: "Kawasaki Distribution Hub",
    propertyNameJP: "川崎物流ハブ",
    yearBuilt: "10 January 2021",
    floors: "6F / B1F",
    landArea: "2,150.2tsubo",
    gba: "5,850.8tsubo",
    nra: "5,290.5tsubo",
    units: "18 units",
    occupancy: "94%",
    location: {
      address: "Kanagawa-ken, Kawasaki-shi, Kawasaki-ku, Higashi-Ogishima 2-1-15",
      addressJP: "神奈川県川崎市川崎区東扇島2-1-15",
      nearestStation: "15-minute drive from Kawasaki Station",
      nearestStationJP: "川崎駅"
    },
    
    reitName: "Japan Industrial REIT",
    reitTicker: "8963",
    yearAcquired: "5 May 2025",
    acquisitionValue: "¥28Bn",
    valuePerNRA: "¥530K",
    noiYield: "5.3%",
    noiAtAcquisition: "¥370mm",
    latestAppraisalValue: "¥30Bn",
    appraisalValuePerNRA: "¥2.1M per tsubo",
    appraisalDate: "25 May 2025",
    ltmNOI: "¥370mm",
    
    newsArticle: {
      title: "Japan Industrial REIT Expands Logistics Portfolio with Kawasaki Acquisition",
      summary: "Japan Industrial REIT has acquired a modern distribution hub in Kanagawa, strengthening its presence in the Greater Tokyo logistics market.",
      content: `Japan Industrial REIT Investment Corporation (8963) has announced the acquisition of Kawasaki Distribution Hub for ¥28 billion, expanding its portfolio of modern logistics facilities in the Greater Tokyo area.

The 6-story distribution facility, completed in 2021, features state-of-the-art logistics infrastructure including automated sorting systems, temperature-controlled storage areas, and advanced security systems. The property is strategically located in Kawasaki, providing excellent access to major transportation networks and serving the Greater Tokyo metropolitan area.

"This acquisition strengthens our position in the rapidly growing logistics sector," commented the fund's CEO. "Kawasaki Distribution Hub represents the next generation of logistics facilities, designed to meet the evolving needs of e-commerce and distribution companies."

The transaction reflects a yield of 5.3%, which is competitive for logistics assets in strategic locations. The property's high occupancy rate of 94% demonstrates strong demand for modern logistics facilities in the Greater Tokyo area.

Market analysts note that this transaction highlights the continued growth of the logistics sector in Japan, driven by the expansion of e-commerce and the increasing demand for efficient supply chain solutions. The acquisition comes at a time when logistics operators are increasingly seeking modern facilities that can support the growing demands of online retail and same-day delivery services.`,
      author: "Industrial Japan",
      publishDate: "2025-05-05",
      tags: ["Logistics", "Kawasaki", "Modern", "Distribution"]
    }
  }
];

export const getTransactionDetail = (id: string): TransactionDetail | undefined => {
  return transactionDetails.find(transaction => transaction.id === id);
};

export const getAllTransactionDetails = (): TransactionDetail[] => {
  return transactionDetails;
};
