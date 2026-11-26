// Japan in Numbers — the figures behind the site.
//
// Every number below is a published statistic, with its source and year
// recorded beside it (see SOURCES at the bottom of this file). Headline
// figures are for 2024 unless a note says otherwise. Nothing here is
// invented: where a series is an estimate, the source says so.

export const COUNTRY = {
  name: "Japan",
  japaneseName: "日本国",
  capital: "Tokyo",
  language: "Japanese",
  currency: "Japanese yen (JPY)",
  government: "Constitutional monarchy, parliamentary system",
  landAreaKm2: 377915,
  landAreaSource: "CIA World Factbook, 2024",
  regions: 47,
  updated: "26 November 2026",
};

// Headline indicators shown on the overview page. `change` is the move on
// the previous year, in the indicator's own units.
export const KEY_INDICATORS = [
  {
    id: "population",
    label: "Population",
    value: 123.8,
    unit: "million",
    display: "123.80 million",
    change: -0.55,
    changeLabel: "−550,000 on 2023",
    year: 2024,
    source: "Statistics Bureau of Japan, Population Estimates (1 Oct 2024)",
    note: "Japanese nationals 120.30m; foreign residents 3.51m.",
  },
  {
    id: "gdp",
    label: "GDP, nominal",
    value: 4.03,
    unit: "$ trillion",
    display: "$4.03 trillion",
    change: -0.19,
    changeLabel: "−$0.19T on 2023 (yen depreciation)",
    year: 2024,
    source: "World Bank, World Development Indicators",
    note: "World's 4th-largest economy; ¥609 trillion in yen terms.",
  },
  {
    id: "gdp-per-capita",
    label: "GDP per capita",
    value: 32487,
    unit: "$",
    display: "$32,487",
    change: -1066,
    changeLabel: "−$1,066 on 2023",
    year: 2024,
    source: "World Bank, World Development Indicators",
    note: "$46,100 at purchasing power parity (CIA World Factbook).",
  },
  {
    id: "unemployment",
    label: "Unemployment rate",
    value: 2.5,
    unit: "%",
    display: "2.5%",
    change: -0.1,
    changeLabel: "−0.1 pts on 2023",
    year: 2024,
    source: "World Bank / ILOSTAT (modelled ILO estimate)",
    note: "Youth unemployment (15–24) 3.9% in 2025.",
  },
  {
    id: "inflation",
    label: "Inflation (CPI)",
    value: 2.7,
    unit: "%",
    display: "2.7%",
    change: -0.6,
    changeLabel: "−0.6 pts on 2023",
    year: 2024,
    source: "World Bank, World Development Indicators",
    note: "Annual average consumer-price inflation.",
  },
  {
    id: "life-expectancy",
    label: "Life expectancy at birth",
    value: 84.0,
    unit: "years",
    display: "84.0 years",
    change: 0.1,
    changeLabel: "+0.1 years on 2023",
    year: 2024,
    source: "World Bank, World Development Indicators",
    note: "Women 87.1 years; men 81.1 years.",
  },
  {
    id: "fertility",
    label: "Total fertility rate",
    value: 1.15,
    unit: "children per woman",
    display: "1.15",
    change: -0.05,
    changeLabel: "−0.05 on 2023",
    year: 2024,
    source: "Ministry of Health, Labour and Welfare, Vital Statistics",
    note: "Lowest on record; replacement level is about 2.1.",
  },
  {
    id: "trade-balance",
    label: "Trade balance (goods)",
    value: -36,
    unit: "$ billion",
    display: "−$36 billion",
    change: 34,
    changeLabel: "Deficit narrowed by $34B on 2023",
    year: 2024,
    source: "Ministry of Finance, Trade Statistics of Japan",
    note: "Exports $707B; imports $743B (customs basis).",
  },
];

// Population, 1 October each year (millions). Census years 2015 and 2020;
// other years are the Statistics Bureau's Population Estimates.
export const POPULATION_SERIES = [
  { year: 2015, pop: 127.09 },
  { year: 2016, pop: 126.93 },
  { year: 2017, pop: 126.71 },
  { year: 2018, pop: 126.44 },
  { year: 2019, pop: 126.17 },
  { year: 2020, pop: 126.15 },
  { year: 2021, pop: 125.50 },
  { year: 2022, pop: 124.95 },
  { year: 2023, pop: 124.35 },
  { year: 2024, pop: 123.80 },
];
export const POPULATION_SERIES_SOURCE =
  "Statistics Bureau of Japan, Population Estimates and Population Census";

// Age structure, 1 October 2024 (millions of people and share of total).
export const AGE_GROUPS = [
  { label: "Aged 0–14", value: 14.0, share: 11.3, note: "Children" },
  { label: "Aged 15–64", value: 73.73, share: 59.6, note: "Working age" },
  { label: "Aged 65+", value: 36.24, share: 29.3, note: "Older people" },
];
export const AGE_GROUPS_SOURCE =
  "Statistics Bureau of Japan, Population Estimates (1 Oct 2024)";

// Share of the population aged 65 and over, selected years (%).
export const AGEING_SERIES = [
  { year: 1990, share: 12.0 },
  { year: 2000, share: 17.4 },
  { year: 2010, share: 23.0 },
  { year: 2015, share: 26.6 },
  { year: 2020, share: 28.6 },
  { year: 2024, share: 29.3 },
];
export const AGEING_SERIES_SOURCE =
  "Statistics Bureau of Japan, Population Estimates and Census";

// Vital statistics, 2024 (rates per 1,000 people, except fertility).
export const VITAL = [
  { label: "Birth rate", value: "5.7", unit: "per 1,000 people", source: "World Bank, WDI 2024" },
  { label: "Death rate", value: "13.3", unit: "per 1,000 people", source: "World Bank, WDI 2024" },
  { label: "Natural change", value: "−7.6", unit: "per 1,000 people", source: "World Bank, WDI 2024 (derived)" },
  { label: "Median age", value: "49.9", unit: "years", source: "United Nations, World Population Prospects 2024" },
  { label: "Urban population", value: "92.2", unit: "% of total", source: "World Bank, WDI 2024" },
  { label: "Population density", value: "340.1", unit: "people per km²", source: "World Bank, WDI 2024" },
];

// All 47 prefectures, 1 October 2024. Population in persons; change is the
// move on 1 October 2023, in persons. Source: Statistics Bureau of Japan,
// Population Estimates (via the published 2024 ranking).
export const PREFECTURES = [
  { name: "Tokyo", pop: 14178000, change: 92000 },
  { name: "Kanagawa", pop: 9225000, change: -4000 },
  { name: "Osaka", pop: 8757000, change: -6000 },
  { name: "Aichi", pop: 7460000, change: -17000 },
  { name: "Saitama", pop: 7332000, change: 1000 },
  { name: "Chiba", pop: 6251000, change: -6000 },
  { name: "Hyogo", pop: 5337000, change: -33000 },
  { name: "Fukuoka", pop: 5092000, change: -11000 },
  { name: "Hokkaido", pop: 5043000, change: -49000 },
  { name: "Shizuoka", pop: 3527000, change: -28000 },
  { name: "Ibaraki", pop: 2806000, change: -19000 },
  { name: "Hiroshima", pop: 2714000, change: -24000 },
  { name: "Kyoto", pop: 2520000, change: -15000 },
  { name: "Miyagi", pop: 2248000, change: -16000 },
  { name: "Niigata", pop: 2099000, change: -27000 },
  { name: "Nagano", pop: 1987000, change: -17000 },
  { name: "Gifu", pop: 1916000, change: -15000 },
  { name: "Gunma", pop: 1890000, change: -12000 },
  { name: "Tochigi", pop: 1885000, change: -12000 },
  { name: "Okayama", pop: 1831000, change: -16000 },
  { name: "Fukushima", pop: 1743000, change: -24000 },
  { name: "Mie", pop: 1711000, change: -16000 },
  { name: "Kumamoto", pop: 1697000, change: -12000 },
  { name: "Kagoshima", pop: 1532000, change: -17000 },
  { name: "Okinawa", pop: 1466000, change: -2000 },
  { name: "Shiga", pop: 1402000, change: -5000 },
  { name: "Nara", pop: 1285000, change: -11000 },
  { name: "Yamaguchi", pop: 1281000, change: -17000 },
  { name: "Ehime", pop: 1276000, change: -15000 },
  { name: "Nagasaki", pop: 1252000, change: -15000 },
  { name: "Aomori", pop: 1165000, change: -19000 },
  { name: "Iwate", pop: 1145000, change: -18000 },
  { name: "Ishikawa", pop: 1098000, change: -11000 },
  { name: "Oita", pop: 1085000, change: -11000 },
  { name: "Miyazaki", pop: 1033000, change: -9000 },
  { name: "Yamagata", pop: 1011000, change: -15000 },
  { name: "Toyama", pop: 997000, change: -10000 },
  { name: "Kagawa", pop: 917000, change: -9000 },
  { name: "Akita", pop: 897000, change: -17000 },
  { name: "Wakayama", pop: 880000, change: -12000 },
  { name: "Yamanashi", pop: 791000, change: -5000 },
  { name: "Saga", pop: 788000, change: -7000 },
  { name: "Fukui", pop: 739000, change: -5000 },
  { name: "Tokushima", pop: 685000, change: -10000 },
  { name: "Kochi", pop: 656000, change: -10000 },
  { name: "Shimane", pop: 642000, change: -8000 },
  { name: "Tottori", pop: 531000, change: -6000 },
];

// GDP, nominal, in current US dollars (World Bank, WDI), with real growth.
export const GDP_SERIES = [
  { year: 2015, gdp: 4.44, growth: 1.6 },
  { year: 2016, gdp: 5.0, growth: 0.8 },
  { year: 2017, gdp: 4.93, growth: 1.7 },
  { year: 2018, gdp: 5.04, growth: 0.6 },
  { year: 2019, gdp: 5.12, growth: -0.4 },
  { year: 2020, gdp: 5.06, growth: -4.1 },
  { year: 2021, gdp: 5.02, growth: 2.6 },
  { year: 2022, gdp: 4.26, growth: 1.1 },
  { year: 2023, gdp: 4.22, growth: 1.5 },
  { year: 2024, gdp: 4.03, growth: 0.1 },
];
export const GDP_SERIES_SOURCE = "World Bank, World Development Indicators";

// Unemployment rate, % of labour force (World Bank / ILO modelled).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, rate: 3.4 },
  { year: 2016, rate: 3.1 },
  { year: 2017, rate: 2.8 },
  { year: 2018, rate: 2.4 },
  { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2021, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

// Consumer-price inflation, annual % (World Bank, WDI).
export const INFLATION_SERIES = [
  { year: 2015, rate: 0.8 },
  { year: 2016, rate: -0.1 },
  { year: 2017, rate: 0.5 },
  { year: 2018, rate: 1.0 },
  { year: 2019, rate: 0.5 },
  { year: 2020, rate: 0.0 },
  { year: 2021, rate: -0.2 },
  { year: 2022, rate: 2.5 },
  { year: 2023, rate: 3.3 },
  { year: 2024, rate: 2.7 },
];

// Gross value added by sector, % of GDP, 2024 (UNSD via Destatis).
export const SECTORS_GVA = [
  { label: "Services", share: 70.3 },
  { label: "Industry", share: 28.7 },
  { label: "Agriculture, forestry and fisheries", share: 1.0 },
];
export const SECTORS_GVA_SOURCE = "United Nations Statistics Division, 2024";

// Employment by sector, % of total employment, 2024 (ILOSTAT).
export const SECTORS_EMPLOYMENT = [
  { label: "Services", share: 73.8 },
  { label: "Industry", share: 23.3 },
  { label: "Agriculture, forestry and fisheries", share: 2.9 },
];
export const SECTORS_EMPLOYMENT_SOURCE = "ILOSTAT, 2024";

// Goods trade, 2024, customs basis (Ministry of Finance, Trade Statistics).
export const TRADE = {
  exportsUsdB: 707,
  importsUsdB: 743,
  balanceUsdB: -36,
  exportsShareGdp: 22.0,
  source: "Ministry of Finance, Trade Statistics of Japan, 2024",
};
export const EXPORT_PARTNERS = [
  { partner: "United States", value: 144.2, share: 19.0 },
  { partner: "China", value: 137.6, share: 18.1 },
  { partner: "South Korea", value: 46.8, share: 6.2 },
  { partner: "Taiwan", value: 45.3, share: 6.0 },
];
export const IMPORT_PARTNERS = [
  { partner: "China", value: 167, share: 22.5 },
  { partner: "United States", value: 85, share: 11.4 },
  { partner: "Australia", value: 55, share: 7.4 },
  { partner: "South Korea", value: 33, share: 4.4 },
];
export const EXPORT_PRODUCTS = [
  { product: "Vehicles and parts", share: 21.7 },
  { product: "Machinery and computers", share: 19.1 },
  { product: "Electrical machinery and electronics", share: 18.5 },
];
export const TRADE_PARTNERS_SOURCE =
  "Ministry of Finance, Trade Statistics of Japan, 2024 (goods, customs basis)";

// Public finance, 2024.
export const PUBLIC_FINANCE = [
  {
    label: "General government gross debt",
    value: "236.7%",
    unit: "of GDP",
    source: "IMF, World Economic Outlook, 2024",
    note: "The highest debt ratio of any advanced economy.",
  },
  {
    label: "Labour force",
    value: "69.4 million",
    unit: "people",
    source: "World Bank / ILO, 2024",
    note: "Labour-force participation 63.3% of people aged 15+.",
  },
  {
    label: "Manufacturing share of GDP",
    value: "18.8%",
    unit: "of GDP",
    source: "World Bank, WDI 2024",
    note: "Japan remains one of the world's largest manufacturers.",
  },
  {
    label: "Military expenditure",
    value: "1.4%",
    unit: "of GDP",
    source: "World Bank / SIPRI, 2024",
    note: "About $55.3 billion in 2024.",
  },
];

// Society and wellbeing.
export const SOCIETY = [
  {
    label: "International visitor arrivals",
    value: "36.87 million",
    unit: "people, 2024",
    source: "Japan National Tourism Organization, 2024",
    note: "A record high, above the pre-pandemic peak of 31.88m in 2019.",
  },
  {
    label: "Health expenditure",
    value: "10.7%",
    unit: "of GDP, 2023",
    source: "World Bank, WDI",
    note: "Universal health insurance covers the whole population.",
  },
  {
    label: "Infant mortality",
    value: "1.8",
    unit: "per 1,000 live births, 2024",
    source: "World Bank, WDI",
    note: "Among the lowest rates in the world.",
  },
  {
    label: "Internet users",
    value: "85.5%",
    unit: "of the population, 2024",
    source: "World Bank, WDI",
    note: "Mobile-cellular subscriptions 178 per 100 people (2023).",
  },
  {
    label: "R&D spending",
    value: "3.4%",
    unit: "of GDP, 2023",
    source: "World Bank, WDI",
    note: "One of the highest R&D intensities in the world.",
  },
  {
    label: "High-tech exports",
    value: "17.6%",
    unit: "of manufactured exports, 2024",
    source: "World Bank, WDI",
    note: "Electronics, machinery and precision instruments lead.",
  },
  {
    label: "Renewable energy",
    value: "8.8%",
    unit: "of total final energy consumption, 2021",
    source: "World Bank, WDI",
    note: "Renewables supply about a quarter of electricity.",
  },
  {
    label: "Tertiary enrolment",
    value: "64.5%",
    unit: "gross, 2023",
    source: "World Bank, WDI",
    note: "Share of the age group enrolled in higher education.",
  },
];

// Every source the site cites, for the Sources page.
export const SOURCES = [
  {
    name: "Statistics Bureau of Japan — Population Estimates",
    publisher: "Ministry of Internal Affairs and Communications",
    usedFor: "Total population, prefecture populations, age structure",
    year: "2024 (1 October estimates; published 14 April 2025)",
  },
  {
    name: "Statistics Bureau of Japan — Population Census",
    publisher: "Ministry of Internal Affairs and Communications",
    usedFor: "Population in census years 2015 and 2020",
    year: "2015, 2020",
  },
  {
    name: "World Bank — World Development Indicators",
    publisher: "World Bank",
    usedFor: "GDP, GDP per capita, unemployment, inflation, life expectancy, trade share, health, education, energy",
    year: "2024 (latest vintage, accessed November 2026)",
  },
  {
    name: "ILOSTAT",
    publisher: "International Labour Organization",
    usedFor: "Unemployment rate and employment by sector",
    year: "2024",
  },
  {
    name: "Ministry of Finance — Trade Statistics of Japan",
    publisher: "Ministry of Finance, Japan",
    usedFor: "Exports, imports, trade balance, trading partners, export products",
    year: "2024 (customs basis)",
  },
  {
    name: "Ministry of Health, Labour and Welfare — Vital Statistics",
    publisher: "Ministry of Health, Labour and Welfare",
    usedFor: "Total fertility rate",
    year: "2024",
  },
  {
    name: "IMF — World Economic Outlook",
    publisher: "International Monetary Fund",
    usedFor: "General government gross debt",
    year: "2024",
  },
  {
    name: "Japan National Tourism Organization",
    publisher: "Japan National Tourism Organization",
    usedFor: "International visitor arrivals",
    year: "2024",
  },
  {
    name: "United Nations — World Population Prospects 2024",
    publisher: "United Nations",
    usedFor: "Median age",
    year: "2024",
  },
  {
    name: "United Nations Statistics Division",
    publisher: "United Nations",
    usedFor: "Gross value added by sector",
    year: "2024",
  },
  {
    name: "CIA World Factbook",
    publisher: "Central Intelligence Agency",
    usedFor: "Land area, GDP at purchasing power parity",
    year: "2024",
  },
];
