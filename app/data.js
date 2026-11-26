// AngkaNusa data: official Indonesian statistics, each figure with its source
// and year. Values are from Badan Pusat Statistik (BPS) unless another source
// is named. Province populations are BPS mid-2024 projections, rounded to the
// nearest thousand; province areas are BPS land areas in square kilometres.

export const META = {
  country: 'Indonesia',
  updated: '26 November 2026',
  currency: 'IDR',
};

export const HEADLINE = [
  { id: 'pop', label: 'Population', value: 281.6, unit: 'million', year: 2024, source: 'BPS', note: 'Mid-year projection' },
  { id: 'gdp', label: 'Gross domestic product', value: 22139, unit: 'Rp trillion', year: 2024, source: 'BPS', note: 'Current prices' },
  { id: 'gdpCapita', label: 'GDP per person', value: 78.62, unit: 'Rp million', year: 2024, source: 'BPS', note: 'About US$4,960' },
  { id: 'growth', label: 'Economic growth', value: 5.03, unit: '% per year', year: 2024, source: 'BPS', note: 'Real GDP, year on year' },
  { id: 'jobless', label: 'Unemployment rate', value: 4.76, unit: '%', year: 2024, source: 'BPS', note: 'August 2024, open unemployment' },
  { id: 'poverty', label: 'Poverty rate', value: 8.57, unit: '%', year: 2024, source: 'BPS', note: 'September 2024, 24.06 million people' },
  { id: 'hdi', label: 'Human Development Index', value: 75.02, unit: 'index', year: 2024, source: 'BPS', note: 'High human development' },
  { id: 'inflation', label: 'Inflation', value: 1.57, unit: '% per year', year: 2024, source: 'BPS', note: 'December 2024, year on year' },
];

// Population, millions, BPS (2020 census; other years mid-year estimates).
export const POPULATION_SERIES = [
  { year: 2010, pop: 237.6 }, { year: 2011, pop: 241.0 }, { year: 2012, pop: 244.2 },
  { year: 2013, pop: 247.4 }, { year: 2014, pop: 250.7 }, { year: 2015, pop: 255.5 },
  { year: 2016, pop: 258.7 }, { year: 2017, pop: 261.9 }, { year: 2018, pop: 265.0 },
  { year: 2019, pop: 268.1 }, { year: 2020, pop: 270.2 }, { year: 2021, pop: 272.7 },
  { year: 2022, pop: 275.8 }, { year: 2023, pop: 278.7 }, { year: 2024, pop: 281.6 },
];

export const AGE_STRUCTURE_2024 = [
  { group: '0–14 years', share: 24.2 },
  { group: '15–64 years', share: 69.3 },
  { group: '65 years and over', share: 6.5 },
];

export const ISLAND_SHARE_2024 = [
  { island: 'Java', share: 55.9 },
  { island: 'Sumatra', share: 21.7 },
  { island: 'Kalimantan', share: 6.4 },
  { island: 'Sulawesi', share: 7.3 },
  { island: 'Bali and Nusa Tenggara', share: 5.4 },
  { island: 'Maluku and Papua', share: 3.3 },
];

// Real GDP growth, % per year, BPS.
export const GDP_GROWTH = [
  { year: 2019, growth: 5.02, nominal: 15833 },
  { year: 2020, growth: -2.07, nominal: 15443 },
  { year: 2021, growth: 3.7, nominal: 16977 },
  { year: 2022, growth: 5.31, nominal: 19588 },
  { year: 2023, growth: 5.05, nominal: 20892 },
  { year: 2024, growth: 5.03, nominal: 22139 },
];

// Share of GDP by sector, %, 2024, BPS.
export const SECTORS_2024 = [
  { sector: 'Manufacturing', share: 18.67 },
  { sector: 'Wholesale and retail trade', share: 12.99 },
  { sector: 'Agriculture, forestry and fishing', share: 12.66 },
  { sector: 'Construction', share: 9.92 },
  { sector: 'Mining and quarrying', share: 8.38 },
  { sector: 'Transportation and storage', share: 5.48 },
  { sector: 'Information and communication', share: 4.28 },
  { sector: 'All other sectors', share: 27.62 },
];

// Inflation, December year on year, %, BPS.
export const INFLATION = [
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Open unemployment rate, August, %, BPS.
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 }, { year: 2024, value: 4.76 },
];

// Poverty rate, %, BPS (March and September rounds).
export const POVERTY = [
  { label: 'Sep 2019', value: 9.22 }, { label: 'Mar 2020', value: 9.78 },
  { label: 'Sep 2020', value: 10.19 }, { label: 'Mar 2021', value: 10.14 },
  { label: 'Sep 2021', value: 9.71 }, { label: 'Mar 2022', value: 9.54 },
  { label: 'Sep 2022', value: 9.57 }, { label: 'Mar 2023', value: 9.36 },
  { label: 'Sep 2023', value: 9.36 }, { label: 'Mar 2024', value: 9.03 },
  { label: 'Sep 2024', value: 8.57 },
];

// Human Development Index, BPS.
export const HDI_SERIES = [
  { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 }, { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 }, { year: 2023, value: 74.39 }, { year: 2024, value: 75.02 },
];

// Trade, US$ billion, BPS.
export const TRADE_2024 = {
  exports: 264.7, imports: 233.66, surplus: 31.04,
  note: 'Exports include oil and gas; non-oil and gas exports were US$250.4 billion.',
};

// People indicators, latest available year.
export const PEOPLE = [
  { indicator: 'Life expectancy at birth', value: '74.20 years', year: 2024, source: 'BPS' },
  { indicator: 'Median age', value: '30.7 years', year: 2024, source: 'BPS' },
  { indicator: 'Share living in urban areas', value: '58.6%', year: 2024, source: 'BPS' },
  { indicator: 'Adult literacy rate', value: '96.0%', year: 2023, source: 'BPS' },
  { indicator: 'Mean years of schooling', value: '9.13 years', year: 2024, source: 'BPS' },
  { indicator: 'Expected years of schooling', value: '13.36 years', year: 2024, source: 'BPS' },
  { indicator: 'Gini ratio', value: '0.381', year: 2024, source: 'BPS, September' },
  { indicator: 'Foreign visitor arrivals', value: '13.89 million', year: 2024, source: 'BPS' },
  { indicator: 'Internet users', value: '221.56 million (79.5%)', year: 2024, source: 'APJII' },
  { indicator: 'Rice production', value: '52.66 million tonnes', year: 2024, source: 'BPS' },
];

// Latest statistical releases, in order.
export const RELEASES = [
  { date: 'Nov 2026', title: 'Population projection 2024: 281.6 million people', topic: 'Population' },
  { date: 'Nov 2026', title: 'GDP grows 5.03% in 2024; nominal GDP Rp 22,139 trillion', topic: 'Economy' },
  { date: 'Oct 2026', title: 'Poverty rate falls to 8.57% in September 2024', topic: 'People' },
  { date: 'Sep 2026', title: 'Open unemployment 4.76% in August 2024, lowest since 2019', topic: 'People' },
  { date: 'Jan 2026', title: 'Human Development Index reaches 75.02 in 2024', topic: 'People' },
  { date: 'Jan 2026', title: 'Inflation 1.57% in December 2024', topic: 'Prices' },
];

// Provinces: name, population (thousands, mid-2024 projection, BPS), area (km2, BPS).
export const PROVINCES = [
  { name: 'Aceh', pop: 5554, area: 57956 },
  { name: 'North Sumatra', pop: 15590, area: 72981 },
  { name: 'West Sumatra', pop: 5946, area: 42013 },
  { name: 'Riau', pop: 6971, area: 87024 },
  { name: 'Jambi', pop: 3631, area: 50058 },
  { name: 'South Sumatra', pop: 8837, area: 91592 },
  { name: 'Bengkulu', pop: 2115, area: 19919 },
  { name: 'Lampung', pop: 9314, area: 34624 },
  { name: 'Bangka Belitung Islands', pop: 1502, area: 16424 },
  { name: 'Riau Islands', pop: 2249, area: 8202 },
  { name: 'Jakarta', pop: 10562, area: 664 },
  { name: 'West Java', pop: 49936, area: 35378 },
  { name: 'Central Java', pop: 37892, area: 32801 },
  { name: 'Yogyakarta', pop: 3759, area: 3133 },
  { name: 'East Java', pop: 41815, area: 47803 },
  { name: 'Banten', pop: 12434, area: 9663 },
  { name: 'Bali', pop: 4318, area: 5780 },
  { name: 'West Nusa Tenggara', pop: 5658, area: 18572 },
  { name: 'East Nusa Tenggara', pop: 5656, area: 47932 },
  { name: 'West Kalimantan', pop: 5915, area: 147307 },
  { name: 'Central Kalimantan', pop: 2770, area: 153564 },
  { name: 'South Kalimantan', pop: 4268, area: 38744 },
  { name: 'East Kalimantan', pop: 4033, area: 129067 },
  { name: 'North Kalimantan', pop: 727, area: 75467 },
  { name: 'North Sulawesi', pop: 2750, area: 13892 },
  { name: 'Central Sulawesi', pop: 3140, area: 61841 },
  { name: 'South Sulawesi', pop: 9400, area: 46717 },
  { name: 'Southeast Sulawesi', pop: 2827, area: 38068 },
  { name: 'Gorontalo', pop: 1248, area: 11257 },
  { name: 'West Sulawesi', pop: 1568, area: 16787 },
  { name: 'Maluku', pop: 2001, area: 46914 },
  { name: 'North Maluku', pop: 1449, area: 31983 },
  { name: 'Papua', pop: 1091, area: 82680 },
  { name: 'West Papua', pop: 600, area: 60295 },
  { name: 'South Papua', pop: 541, area: 127280 },
  { name: 'Central Papua', pop: 1374, area: 66130 },
  { name: 'Highland Papua', pop: 1471, area: 51213 },
  { name: 'Southwest Papua', pop: 621, area: 38768 },
];

export function totalPopulationThousands() {
  return PROVINCES.reduce((sum, p) => sum + p.pop, 0);
}

export function density(province) {
  return (province.pop * 1000) / province.area;
}

export function formatNumber(n, decimals = 0) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function formatPopThousands(thousands) {
  if (thousands >= 1000) return `${formatNumber(thousands / 1000, 1)} million`;
  return `${formatNumber(thousands)} thousand`;
}
