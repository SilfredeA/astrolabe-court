export const CULTURES = [
  { id: "yoruba", people: "Yoruba", land: "West African coast" },
  { id: "amhara", people: "Amhara", land: "Ethiopian highlands" },
  { id: "hausa", people: "Hausa", land: "The Sahel" },
  { id: "zulu", people: "Zulu", land: "Southern African grassland" },
  { id: "han", people: "Han", land: "Chinese river valley" },
  { id: "japanese", people: "Japanese", land: "Cedar mountains" },
  { id: "korean", people: "Korean", land: "Korean river valley" },
  { id: "mongolian", people: "Mongolian", land: "The steppe" },
  { id: "tamil", people: "Tamil", land: "Tamil coast" },
  { id: "arab", people: "Arab", land: "Levantine hills" },
  { id: "persian", people: "Persian", land: "Persian plateau" },
  { id: "turkish", people: "Turkish", land: "Anatolian hills" },
  { id: "slavic", people: "Slavic", land: "A river plain" },
  { id: "sami", people: "Sámi", land: "The northern coast" },
  { id: "inuit", people: "Inuit", land: "The arctic shore" },
  { id: "quechua", people: "Quechua", land: "Andean highlands" },
  { id: "mexican", people: "Mexican", land: "A highland valley" },
  { id: "maori", people: "Māori", land: "Aotearoa coast" },
  { id: "filipino", people: "Filipino", land: "Philippine coast" },
] as const;

export type Culture = (typeof CULTURES)[number];

export function cultureFor(id: number): Culture {
  const n = CULTURES.length;
  const index = ((id * 7) % n + n) % n;
  return CULTURES[index];
}
