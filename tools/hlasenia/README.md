# Ukážky staničných hlásení

`node tools/hlasenia/ukazky.mjs kam [priečinok hlasov]` vyrobí zvukové ukážky (wav) tým istým kódom, akým hlási stanica v hre, aj so znelkou a ozvenou. Hru netreba spúšťať.

Nové vety a názvy staníc sa nahrávajú nástrojom `tools/hlasy.py`. Voľba `nove` doplní len to, čo ešte chýba:

`python3 tools/hlasy.py model.onnx nove`

Hlas je Piper `sk_SK-lili-medium` (CC0). Či má každá veta nahrávku, overí `tools/skusky/hlasenia.mjs`.
