// Odtiene stien (c) a striech (r) jednotlivých hradov určené okom z fotografií (Wikimedia Commons, 28. 12. 2026). Kľúč je číslo farby z tools/hrady.py:
// steny 0 kameň, 1 piesková, 2 biela, 3 svetlý kameň, 4 hnedastá, 5 travertín, 6 ružovkastá; strechy 0 hnedý šindeľ, 1 tmavý šindeľ, 2 červená, 3 medená, 4 modrosivá, 5 hnedočervená. Čo tu nie je, má spoločnú farbu z hrady.js.
export const FARBY_HRADOV = {
  likava: { c: { 0: 0xc4baa6, 3: 0xe8d8bc } },
  strecno: { c: { 3: 0xd3d0c7 } },
  trencin: { c: { 0: 0xcac1b0, 1: 0xdacdb4 }, r: { 0: 0x4b4441, 1: 0x45464a } },
  orava: { c: { 0: 0xb6aea0, 1: 0xd2be9c, 4: 0xb9ad98 }, r: { 0: 0x534842 } },
  povazsky: { c: { 0: 0xbab09f } },
  budatin: { c: { 0: 0xb9b3a6, 1: 0xb58a5e, 2: 0xf2efe8 }, r: { 1: 0x46484b, 2: 0xa65039 } },
  zvolen: { c: { 0: 0xc8beae, 1: 0xe6dbc3, 2: 0xe9e2d4 }, r: { 0: 0x57483e, 1: 0x4d4844 } },
  spis: { c: { 5: 0xeee5d1 } },
  bratislava: { c: { 0: 0xc2b8a6, 2: 0xf5f3ed }, r: { 5: 0xb2553a } },
  bojnice: { c: { 6: 0xddccb0 }, r: { 0: 0x5a4a40, 1: 0x4c5154, 2: 0xb0583d, 3: 0x74988f } },
  beckov: { c: { 3: 0xd6ccb8 } },
  viglas: { c: { 0: 0xb9af9e, 1: 0xe6d3a6, 2: 0xeadbb6 }, r: { 0: 0x4a423e, 1: 0x434142 } },
  filakovo: { c: { 0: 0xad9e8f, 1: 0xb59c7c }, r: { 0: 0x63544a, 1: 0x4d4642 } },
  lupca: { c: { 0: 0xcbc1b2, 1: 0xd9caac, 2: 0xe4dccb }, r: { 1: 0x474c52, 2: 0x9c4b3a, 4: 0x4d5660 } },
  sasov: { c: { 0: 0xcdc3ae, 1: 0xc9bb9e } },
  nitra: { c: { 0: 0xd5c7b0, 1: 0xe5d8bc, 2: 0xeee6d5 }, r: { 1: 0x4d555b, 2: 0xb3583b, 3: 0x6c938c } },
};
