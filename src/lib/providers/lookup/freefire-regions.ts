export const FREE_FIRE_REGIONS = [
  "BD",
  "IND",
  "PK",
  "SG",
  "ID",
  "TH",
  "VN",
  "TW",
  "BR",
  "SAC",
  "US",
  "NA",
  "ME",
  "RU",
  "CIS",
] as const;

export const FREE_FIRE_REGION_SET = new Set<string>(FREE_FIRE_REGIONS);
