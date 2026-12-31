#!/usr/bin/env python3
"""Údaje pre modely kúpalísk (src/modely/stavby/kupaliska.json) z podkladov, ktoré pripraví tools/kupaliska.py (mapa, vysky, snimky).
python3 tools/kupaliska-model.py [skratky]   bez skratiek všetky areály
Budovy, bazény: OpenStreetMap. Výška budov po častiach, stromov a toboganov: laserový povrch DMP 1.0. Farby striech a vody, dlažba a piesok: ortofotomozaika.
Ručne obkreslené podľa snímok sú hranice areálu (o), tobogany (r = rúry, z = široké žľaby, m = misy), veže (v), stany (s) a parkoviská (p). Metre od stredu areálu, x = východ, z = juh."""
import json, sys, math, os, numpy as np, cv2
from shapely.geometry import Polygon, MultiPolygon, Point, LineString, box
from shapely.ops import unary_union
W = '/tmp/kupaliska/'; KAM = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/modely/stavby/kupaliska.json')
k = lambda x, z, R, ot: ('k', x, z, R, ot)  # závit rúry: stred, polomer, počet otáčok (+ = na snímke v smere hodín)
BI, ZL, OR, CE, MO, TY, ZE, SV, RU, TM, BE = 0xf0f2ee, 0xf0c83c, 0xe8832e, 0xd2402c, 0x2f78c8, 0x3fb8c8, 0x3ea35a, 0x9fd4ea, 0xd98a92, 0x4a5a9a, 0xe8c8a0
A = {
 'poprad': dict(n='AquaCity Poprad', o=[[-132, -118], [-98, -158], [-55, -145], [-10, -140], [0, -108], [45, -98], [78, -88], [128, -36], [85, 20], [46, 68], [5, 75], [-55, 45], [-95, 28], [-138, 5], [-118, -80]], t=[6, 2, 1, 14, 3],
   r=[([[33, -20], k(30.5, -12, 3.4, 1.3), k(25.5, -5.5, 3.3, -1.3), [31, -3], [35, -8]], BI, 0xd5dbd8), ([[28, -21], [23, -17], k(20.5, -12, 3.1, -1.4), [26, -9], [33, -8]], 0xcdbb94, 0xb9a67e), ([[-1, 45], [-5, 40], [-8, 36], k(-13.5, 38.3, 3.4, -1.3), [-9, 43]], ZL, 0xf6dc7a), ([[-2, 46], [-8, 39], k(-12, 33.6, 3.2, 1.3), [-8, 40]], CE, 0xf0d040)],
   z=[([[4, 50.5], [11.5, 57]], 4, [0xeee3a0]), ([[3, 46], [9, 43]], 4, [CE, BI, CE])], v=[[0, 48.5, 7, 6]], p=[[[-128, -118], [-98, -155], [-74, -128], [-104, -94]], [[-62, -148], [-14, -138], [-4, -118], [-34, -98]]]),
 'podhajska': dict(n='Termálne kúpalisko Podhájska', o=[[66, -120], [84, -124], [122, -92], [176, -34], [140, 12], [98, 30], [58, 62], [12, 104], [-48, 116], [-56, 126], [-122, 128], [-122, 40], [-60, 24], [-27, 14], [2, -22], [28, -56]], t=[2, 18, 11, 9, 8],
   r=[([[157, -33], [152, -46], [142, -58.5], [137.5, -60.5], [134, -57], [138, -53.5], [148, -51], [153, -43], [149, -36], [140, -49], [130, -62], [121, -74]], 0xd9702c, 0xc25c20), ([[146, -19], [141, -19], [137, -23], [132, -25], [125, -25], [120, -28], k(120, -33.5, 4, -1.3), [121, -41], [121.5, -45]], BI, 0xe8a04a), ([[156, -30], k(149, -29, 4, 1.2), [146, -36], [133, -55], [120, -74]], 0xd8d050, 0x5aa86a)],
   z=[([[166, -33], [152, -49], [137, -66]], 7, [ZL, ZL, 0xf6e6a0, SV, TY, TY], 1), ([[151, -17], [134, -34]], 3.6, [ZL, BI, ZL], 0)], v=[[158, -29, 9, 6]], p=[[[-52, -205], [40, -222], [58, -160], [-48, -148]]], f=[[84, -124, 122, -92]]),
 'turciantep': dict(n='Spa & Aquapark Turčianske Teplice', o=[[-36, 52], [-30, 40], [-6, -1], [10, 4], [22, 12], [44, 18], [62, 44], [63, 80], [55, 93], [12, 69], [-14, 58]], t=[18, 2, 3, 0, 19],
   r=[([[16, 19], [21, 20], [27, 19], [30, 23], [27, 27.5], [22, 28], [16, 25], [11, 22]], OR, 0xf0a050), ([[15, 18], k(24, 25, 3.2, 1.2), k(17.5, 26, 3.3, -1.2), k(19.5, 32.5, 3.2, 1.2), [14, 23], [11, 23]], TM, 0x6a78b8)],
   z=[([[37.5, 20], [37.5, 33]], 3, [ZL, CE, 0x9a4aa8, TY], 1)], v=[[14, 16, 4, 4], [37.5, 19.5, 4, 2.5]], nizka=[20], s=[[[-5, 3], [16, 12.5], [5, 34], [-14, 23]], [[-24, 33], [-10, 40], [-17, 54], [-31, 46]]], p=[[[-46, -32], [-22, -40], [-2, -8], [-14, 6], [-40, 8]]]),
 'rajtep': dict(n='Kúpele Aphrodite Rajecké Teplice', o=[[-42, -84], [38, -98], [44, -56], [62, -30], [54, -10], [35, 35], [6, 66], [-13, 72], [-46, 48], [-76, -4], [-76, -28], [-60, -58], [-44, -56]], t=[0, 2, 14, 19, 18], sklo=[], z=[], r=[], v=[], p=[]),
 'kubin': dict(n='AquaRelax Dolný Kubín', o=[[-72, -30], [-60, -40], [-20, -26], [4, -32], [18, -64], [60, -50], [62, -30], [53, 0], [30, 34], [18, 50], [-30, 40], [-70, 0]], t=[0, 2, 6, 1],
   r=[([[36, -4], [42, -8], k(47, -4, 4.2, 1.1), k(42.5, 4.5, 4.2, -1.4), [40, 0], [36, -2]], BI, 0xd8dedd), ([[36, -3], k(42.5, 4.5, 3, 1.4), [37, 2]], BI, 0xd8dedd)], z=[], v=[], p=[[[18, -84], [72, -62], [68, -52], [16, -74]]]),
 'dstreda': dict(n='Thermalpark Dunajská Streda', o=[[-76, -46], [-30, -76], [-6, -74], [8, -106], [38, -140], [74, -136], [66, -100], [120, -56], [92, -20], [86, 14], [46, 40], [2, 48], [-2, 106], [-34, 106], [-46, 90], [-96, 66], [-94, 54], [-70, 46], [-90, 20], [-86, -30]], t=[2, 8, 18, 9, 11],
   r=[([[82, -20], [75, -15.5], k(69, -13, 5, -1.2), k(75, -6.5, 5, 1.2), [70, -7]], SV, 0x78b8d8), ([[-28, 81], k(-28, 75, 3.2, 1.3), k(-27, 68, 3, -1.3), [-23.5, 62]], MO, 0x1f5aa0), ([[-22, 85], k(-17, 86, 3.5, 1.1), [-20, 90], [-17, 97], [-21, 102.5], [-25, 98], [-21, 90], [-16, 82], [-8, 69]], OR, 0xf0a84a), ([[-19, 81], [-15, 73], [-9, 59]], 0xc8d84a, 0xa8b83a)],
   z=[([[-22, 79], [-16, 57]], 5, [MO, ZL, MO, ZL, MO], 1)], v=[[82.5, -20.5, 4, 4], [-27, 85, 12, 6]], p=[[[70, -212], [205, -150], [150, -78], [40, -172]]]),
 'nzamky': dict(n='Štrand Nové Zámky', o=[[-86, -74], [-25, -90], [40, -90], [60, -76], [57, -20], [46, 40], [38, 100], [24, 134], [-60, 136], [-76, 60], [-80, 25], [-82, -30]], t=[2, 11, 9, 8, 18],
   r=[([[37, 3], [38, -1], [41, -1.5], [45, 2], [43, 8], [40, 14], k(35.5, 12, 4, 1.2), [32, 19], [30.5, 25], k(34, 27, 4.2, -1.2), [28, 22], [25, 20]], 0x4f9fd8, 0x3a86c0), ([[12, -5], k(12.5, .5, 1.8, 1.2)], ZE, 0x2f8a4a)],
   z=[([[11, -8], [11, -16]], 3, [ZE, 0xf2e69a, ZL, OR, CE], 1)], v=[[37, 4, 4, 4], [11, -6, 4, 3.5]], p=[[[-190, 25], [-125, 45], [-110, 92], [-215, 62]]]),
 'senec': dict(n='Aquapark Senec', o=[[-60, -98], [-40, -110], [18, -112], [50, 20], [58, 65], [63, 112], [6, 136], [-26, 131], [-26, 92], [-6, 92], [-6, 68], [-42, 62], [-42, 6], [-47, 6], [-62, -50]], t=[2, 3, 18, 11],
   r=[([[3, -98], [4.5, -92], k(8, -90.5, 4.2, -1.2), k(12, -97, 4.2, 1.2), k(15.5, -89.5, 4.2, 1.1), [8, -86.5], [5, -83], [5.5, -78.5]], CE, 0xe06a44), ([[-33, -97], [-36.5, -90], [-36, -84], [-33, -80.5], k(-29, -84, 3.4, -1.2)], SV, 0x6aaede), ([[-1, 11], [-4, 16], k(-6.5, 22, 3.2, -1.1), k(-7, 27, 3, 1.2), [-10, 26], [-8.5, 31.5]], SV, 0xc8e4f0), ([[6.8, 85], [5.5, 77], [3, 74.5], k(1, 77, 3.3, -.8), k(1.5, 70, 3.4, 1.1), k(7.5, 66.5, 3.1, 1.2), [13, 68]], OR, TM)],
   z=[([[-22, -96], [-15.5, -67]], 2, [ZL, 0xf4e08a], 0), ([[-17.6, -97], [-12, -67]], 3.6, [CE, OR, CE], 0), ([[-13, -98], [-8, -68.5]], 6.4, [BE, 0xf0d4b0, BE], 0), ([[-3, -100], [1.2, -77]], 1.6, [SV, 0x5aa0d0], 0), ([[0, -100], [3.6, -78]], 1.6, [ZE, 0x7ac88a], 0), ([[-1.5, 9.5], [.5, 22]], 4.4, [BE, 0xf0d4b0, BE], 0)], v=[[-14, -100, 33, 3, -11], [-1.5, 8, 5, 3, -8], [-32, -98, 4, 4]], p=[[[2, 142], [122, 122], [136, 152], [14, 182]]]),
 'sturovo': dict(n='Vadaš Štúrovo', o=[[-126, -62], [-100, -80], [-45, -110], [-12, -112], [16, -84], [60, -72], [108, -50], [126, 30], [122, 140], [96, 160], [118, 182], [88, 198], [-4, 192], [-6, 150], [-24, 128], [-22, 60], [-96, 60], [-128, 78], [-128, 20]], t=[2, 11, 8, 18, 9],
   r=[([[42, 5], [50, 8], [55, 8.5], [57.5, 5], [54, 1], [46, -4], [38, -9], [30, -13], [8, -25]], 0xdb9040, 0xc87c30), ([[37, 3.5], [32, 0], [32, -5], [40, -10], [48, -16], [49.5, -20], [46, -22], [42, -19], [38, -14], [34, -14], k(36.5, -16.5, 3, 1.1), [30, -17], [17, -25]], OR, 0xc8662a), ([[40, 3], [39.5, -4], k(43, -6, 3, 1.1), [36, -4], [29, -8], [8, -17]], 0x3f8ad0, 0x2f6fb0), ([[37, 6], [31, 4], [29, 8], [32, 11], [35, 15], k(33, 18, 3.2, 1), [31, 12], [25, 13.5], [13, 9]], 0x3fb0a0, 0x2f7ab8)],
   z=[([[43, 15], [41.5, 32], [38, 52]], 3.6, [ZL, 0xf4d85a, ZL], 0), ([[27, 8.5], [16.5, 3]], 3, [BI, 0xe8dcc8, BI], 0)], v=[[39.5, 9, 7, 11]], p=[[[-8, 198], [92, 200], [92, 250], [-10, 250]], [[96, 202], [190, 200], [184, 268], [98, 262]]]),
 'tatralandia': dict(n='Tatralandia', o=[[-130, -183], [-45, -138], [0, -118], [70, -92], [125, -85], [165, -50], [190, -65], [232, -20], [258, -15], [255, 15], [232, 55], [210, 95], [178, 112], [125, 80], [84, 20], [75, 65], [48, 72], [32, 118], [8, 150], [-4, 172], [-36, 172], [-36, 130], [-120, 100], [-150, 86], [-145, 64], [-235, 45], [-182, -70]], t=[0, 2, 6, 14, 1],
   r=[([[105, -53], [97, -58], [92, -56], [86, -46], [80, -43], [70, -42.5], [65, -37], [67, -30], [73, -28.5], [79, -33], [84, -27]], MO, BI, 1.3), ([[104, -48], [100, -42], [101, -34], [106, -32], [115, -33], [120, -30], [121, -23], k(124, -15, 5.6, -1.2), [131, -20], [132, -28], [128, -35], [118, -39], [110, -41], [104, -38], [100, -28], [96, -20]], ZL, 0xf4eec0, 1.3), ([[38, -53], [46, -50], k(52, -50, 4.4, -1.2), k(61, -41, 4.5, 1.2), [58, -33], [53, -29]], BI, 0xdedfda, 1.2),
      ([[-3, -26], [3, -28], [5, -34], [8, -36.5], [18, -38], [20, -35], [16, -30], k(16, -26.5, 3, -1.2), [23, -21], [30, -20]], ZE, 0x6ac89a), ([[-3, -23], [6, -23], [8, -28], [6, -34], [12, -39], [16, -36], [11, -31], [13, -25], [22, -20]], 0xa8707e, 0xb88490),
      ([[45, 12], [48, 7], [57, 5], [64, 9], k(69, 11.5, 3, 1.2), [66, 17], k(61, 21, 3.4, 1.2), k(61, 28, 3, -1.2), [57, 30]], SV, OR), ([[46, 17], [60, 17], [67, 18], [71, 25], [77, 27.5], [82, 24], [80, 20]], RU, BI), ([[43, 10], [43.5, 5], [49, 3], k(49, 9.5, 3.6, 1.3), k(58, 9, 3.2, -1.3), [64, 14]], TM, CE),
      ([[-24, 61], [-33, 60], k(-31, 55, 4.8, 1.3), [-39, 57], k(-45, 55.5, 4.2, -1.2), [-51, 53], k(-51, 49.5, 3.4, 1.2), [-57, 47], [-61, 47], [-64, 52], [-63, 59], [-67, 62], [-71, 60], [-71, 55]], 0x2f9a62, 0x4ab87a), ([[-24, 68], [-31, 65], [-34, 60], [-42, 62], [-49, 61], [-53, 58], [-60, 56]], 0xeee4b0, 0x8a94a0),
      ([[-99, 88], [-91, 90], [-89, 95], [-88, 99], [-84, 99], [-83, 95], [-86, 90], [-82, 88], [-79, 91], k(-74, 95, 3.6, 1.2), k(-67, 97.5, 3.2, -1.2), [-60, 96], [-53, 98]], 0xeee4a8, 0xe0d490), ([[-97, 92], [-92, 95], [-90, 100], k(-83, 104, 3.2, 1.2), [-79, 99.5], [-74, 105], [-68, 103], [-65, 107], [-66, 112], [-62, 113], [-60, 109], [-64, 103], [-60, 100], [-55, 102]], 0xd8a08c, 0xa8c8a8), ([[-9, 103], [-17, 101.5], [-22, 105], k(-27.5, 103.5, 4.3, -1.1), [-22, 110], k(-18, 113, 4.2, 1.1), k(-17.5, 108.5, 3, -1.2), [-22, 103]], BI, 0xdcdfdb)],
   z=[([[99, -62], [83, -25]], 7, [MO, BI, MO, SV, MO, BI, MO], 1), ([[38, -46], [46, -32]], 15, [BI, 0xb5705e, BI, 0xb5705e, BI, 0xb5705e, BI], 1), ([[-9, -18.5], [20, -13]], 5, [TY, SV, TY, SV, TY], 0), ([[-97, 78.5], [-58, 88.5]], 8, [SV, 0xc8e8f4, SV, 0xc8e8f4, SV, 0xc8e8f4], 0), ([[-92, 73], [-53, 84]], 1.6, [RU], 0), ([[-85, 72], [-55, 80.5]], 1.6, [0x5a9ac8], 0)],
   m=[[33, -52, 4.2, OR], [77, 20, 6, RU], [-79, 99, 3, BI], [-54, 102.5, 4, BI]], v=[[109, -50, 9, 8, 30], [34, -50, 7, 6, 30], [-9, -21, 4, 7, 12], [43, 14.5, 5, 5, 15], [-21, 65, 6, 10, 20], [-100.5, 91, 5, 5]], s=[], sklo=[53, 60, 66], p=[[[-62, 176], [-14, 198], [-42, 240], [-84, 206]], [[34, 160], [126, 208], [98, 268], [4, 200]]]),
 'vmeder': dict(n='Thermal Corvinus Veľký Meder', o=[[-66, -126], [-42, -136], [60, -116], [85, -110], [130, -99], [164, -89], [168, -30], [164, 25], [152, 60], [142, 100], [110, 118], [60, 112], [54, 88], [40, 60], [-30, 50], [-45, 68], [-60, 60], [-60, 40], [-86, 16], [-102, 10], [-122, -45], [-100, -58]], t=[9, 2, 11, 17, 8],
   r=[([[13, -114], [11.5, -107], k(7, -109, 5.2, 1.2), [0, -109], [-4, -112], [-7, -112], [-10, -109], [-14, -109], [-18, -114], [-22, -118], [-30, -119], [-40, -119.5]], 0xdb7a56, 0xc8643e), ([[17, -113], [19, -108.5], [28, -109], [42, -111], [50, -108], [55, -103], [44, -104], [32, -106]], 0x5ab06a, 0xe08a6a)],
   z=[([[12, -116], [-18, -123], [-47, -128]], 5, [OR, ZL, 0xe8e0a0, ZE, TY], 0), ([[21, -118], [48, -114], [57, -107]], 5, [ZE, SV, MO, SV, ZE], 1)], v=[[16, -116.5, 7, 6, 10]], p=[[[172, -14], [196, 10], [186, 70], [156, 62]], [[205, -80], [245, -72], [240, -10], [205, -14]]]),
}
SK = {'turciantep': 'turteplice', 'rajtep': 'rajteplice', 'tatralandia': 'tatry'}

def model(i):
    a = A[i]; o = json.load(open(W + i + '.json')); D = np.load(W + i + '_dmp.npy'); I = cv2.imread(W + i + '_cista.jpg'); R = I.shape[0] // 8; import kupaliska as Q; lo, la = Q.K[i][1:3]
    P = Polygon(a['o']).buffer(0); vn = lambda q: P.contains(Point(np.mean(q, 0))); mk = lambda q, s, d=0: cv2.dilate(cv2.fillPoly(np.zeros((2 * R * s,) * 2, np.uint8), [np.round((np.array(q) + R) * s).astype(np.int32)], 1), np.ones((2 * d + 1,) * 2, np.uint8)) if d else cv2.fillPoly(np.zeros((2 * R * s,) * 2, np.uint8), [np.round((np.array(q) + R) * s).astype(np.int32)], 1)
    B = [(j, b) for j, b in enumerate(o['b']) if vn(b['p']) and b['S'] > 4]; V = [v for v in o['v'] if v['k'][0] == 'swimming_pool' and vn(v['p'])]
    pl = mk(a['o'], 1); bm = np.zeros_like(pl)
    for _, b in B: bm |= mk(b['p'], 1, 2)
    vm = np.zeros_like(pl)
    for v in V: vm |= mk(v['p'], 1, 1)
    H1 = cv2.resize(I, (2 * R, 2 * R), interpolation=cv2.INTER_AREA); hsv = cv2.cvtColor(H1, cv2.COLOR_BGR2HSV); zel = ((H1[..., 1].astype(int) - H1[..., 2] > 6) & (H1[..., 1].astype(int) - H1[..., 0] > -4) & (hsv[..., 2] < 175)) | (hsv[..., 2] < 70)
    nic = (pl > 0) & (bm == 0) & (vm == 0) & ~np.isnan(D); T = float(np.percentile(D[nic], 25)); print(i, 'terén', round(T, 1), 'rozptyl', np.percentile(D[nic], (3, 10, 25, 40)).round(1)); roz = i == 'podhajska' or float(np.percentile(D[nic], 40) - np.percentile(D[nic], 5)) > 3; h = np.nan_to_num(D, nan=T) - T; ur = {}
    if roz:  # areál vo svahu: terén po štvorcoch 12 m, výšky sa rátajú od neho
        c = np.arange(6, 2 * R, 12); G0 = np.array([[np.percentile(q, 15) if len(q := D[max(0, r - 18):r + 18, max(0, x - 18):x + 18][nic[max(0, r - 18):r + 18, max(0, x - 18):x + 18]]) > 30 else np.nan for x in c] for r in c]); w_ = (~np.isnan(G0)).astype(np.float32); g_ = cv2.GaussianBlur(np.nan_to_num(G0).astype(np.float32), (0, 0), 1.6) / np.maximum(1e-6, cv2.GaussianBlur(w_, (0, 0), 1.6)); g_[cv2.GaussianBlur(w_, (0, 0), 1.6) < 1e-4] = T
        mr = np.zeros(g_.shape, np.uint8)
        for v in V:  # bazén je v jednej rovine, susedné bazény na spoločných štvorcoch tiež
            Q = Polygon(v['p']).buffer(1.5)
            for r in range(len(c)):
                for x in range(len(c)):
                    if Q.intersects(box(x * 12 - R, r * 12 - R, x * 12 - R + 12, r * 12 - R + 12)): mr[r, x] = 1
        nk, zk = cv2.connectedComponents(mr, connectivity=4)
        for k in range(1, nk): print('  bazény na svahu', (zk == k).sum(), 'štvorcov, rozdiel', round(float(np.ptp(g_[zk == k])), 1)); g_[zk == k] = np.median(g_[zk == k])
        h = np.nan_to_num(D, nan=T) - np.kron(np.pad(g_, (0, 1), 'edge'), np.ones((12, 12)))[:2 * R, :2 * R]; ur = {(r, x): round(float(g_[r, x]) - T, 1) for r in range(len(c)) for x in range(len(c))}
    X_ = H1[(pl > 0) & ~zel & (hsv[..., 2] > 130) & (hsv[..., 1] < 60)].astype(float); bal = X_.mean() / X_.mean(0) if len(X_) > 200 else np.ones(3)  # snímky sú do zelena, vyrovná ich svetlý betón
    fa = lambda m, t=.88: int('%02x%02x%02x' % tuple(int(v) for v in np.clip((np.median(I[m > 0], 0) * bal)[::-1] * t, 0, 240)), 16) if (m > 0).any() else 0xcccccc
    r1 = lambda q: [[round(x, 1), round(z, 1)] for x, z in q]
    gg_ = lambda c: (c >> 8 & 255) > (c >> 16) + 4 and (c >> 8 & 255) > (c & 255) + 2 or (c >> 8 & 255) < 70
    # budovy: základ do výšky najnižšej veľkej časti a nad ním vyššie časti
    bud = []
    for j, b in B:
        q = np.array(b['p']); S = b['S']; m = mk(q, 1); v = h[m > 0]; t0 = b.get('t', T) - T; g = Polygon(q).buffer(0)
        if not len(v): continue
        h50 = float(np.percentile(v, 50)); h90 = float(np.percentile(v, 92)); h15 = float(np.percentile(v, 15)); c = fa(mk(q, 4)); z = {'p': r1(q), 'c': c}
        if S < 400 and gg_(c): c = z['c'] = 0x85766a; h50, h90, h15 = min(h50, 4.5), min(h90, 5.2), min(h15, 3)  # zakrytá stromom
        if S < 75: h50, h90 = min(h50, 3.6), min(h90, 4.6)
        if j in a.get('nizka', []): h50 = h90 = h15 = 4.; S = 100
        if h90 < 1.6: h50 = h15 = h90 = 2.6  # laser ju nezachytil, novšia alebo pod stromom
        (cx, cz), (w, d), uh = cv2.minAreaRect(q.astype(np.float32)); plno = S / max(1, w * d); rr, gg, bb = c >> 16, c >> 8 & 255, c & 255
        if j in a.get('sklo', []): z['f'] = 's'
        if S < 1400 and plno > .82 and (h90 - h15 > 1.7 or rr > bb + 28) and S > 14 and min(w, d) > 2.5 and j not in a.get('sklo', []):
            hr = max(h90, 2.8); od = max(2.3, min(h15 if h15 > 2 else hr * .62, hr - min(w, d) * .16)); z.update(h=round(od, 1), s=[round(cx, 1), round(cz, 1), round(w, 1), round(d, 1), round(uh, 1), round(hr - od, 1)])
        elif S < 260: z['h'] = round(max(2.4, h50), 1)
        else:
            E = cv2.medianBlur(np.clip(h, 0, 60).astype(np.float32), 5); u = sorted(E[m > 0]); L = [max(2.6, float(np.percentile(u, 12)))]; x = L[0]
            while True:
                n = [y for y in u if y > x + 2.4]
                if len(n) < 45: break
                x = float(np.percentile(n, 25)); L.append(x)
                if len(L) > 5: break
            z['h'] = round(L[0], 1); z['n'] = []
            for x in L[1:]:
                M = cv2.morphologyEx(((E > x - 1.1) & (m > 0)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
                for K_ in cv2.findContours(cv2.resize(M * 255, None, fx=2, fy=2, interpolation=cv2.INTER_LINEAR) // 128, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]:
                    if cv2.contourArea(K_) < 4 * 40: continue
                    G = Polygon(cv2.approxPolyDP(K_, 2.6, True)[:, 0] / 2 - R).buffer(0).intersection(g.buffer(-.15))
                    for G in getattr(G, 'geoms', [G]):
                        if G.geom_type == 'Polygon' and G.area > 36:
                            C = list(G.simplify(.8).exterior.coords)[:-1]; y = float(np.median(E[mk(C, 1) > 0])); z['n'].append([r1(C), round(max(x, y), 1), fa(mk(C, 4))])
        bud.append(z)
    baz = []
    for v in V:
        g = Polygon(v['p']); v_m = cv2.erode(mk(v['p'], 4), np.ones((7, 7), np.uint8)); c = fa(v_m, 1); mod = np.median(I[v_m > 0], 0) if (v_m > 0).any() else [230, 190, 90]
        if i in ('kubin',) or not (mod[0] > mod[2] + 12 or (mod[1] > mod[2] + 25)) or mod[2] > 215 or (c & 255) < (c >> 8 & 255) - 25: c = 0x74cfe0  # snímka je staršia ako bazén alebo je pod strechou
        if any(Polygon(b['p']).buffer(0).contains(g.centroid) for _, b in B): continue
        c = min(c >> 16, 112) << 16 | min(c >> 8 & 255, 196) << 8 | min(c & 255, 216)  # na slnku by svetlá voda bola v hre biela
        baz.append([r1(v['p']), c])
    # rúry: závity sa rozpíšu na body, výška začiatku z lasera
    def cesta(p):
        o_ = []
        for q in p:
            if q[0] != 'k': o_.append(list(q)); continue
            _, x, z, r, ot = q; l = o_[-1] if o_ else [x, z - r]; a0 = math.atan2(l[1] - z, l[0] - x) + math.copysign(.5, ot); n = max(4, round(abs(ot) * 8)); o_ += [[x + math.cos(a0 + 2 * math.pi * ot * e / n) * r, z + math.sin(a0 + 2 * math.pi * ot * e / n) * r] for e in range(n + 1)]
        return o_
    vy = lambda x, z, r=2: float(np.nanmax(h[max(0, int(z + R) - r):int(z + R) + r + 1, max(0, int(x + R) - r):int(x + R) + r + 1]))
    rur = []
    for q in a['r']:
        p = cesta(q[0]); H0 = min(22, max(4.5, vy(*p[0], 3) - .6)); s = np.r_[0, np.cumsum(np.hypot(*np.diff(np.array(p), axis=0).T))]; s /= s[-1]; y = H0 + (0.9 - H0) * s ** .92
        rur.append([[[round(x, 1), round(float(t), 1), round(z, 1)] for (x, z), t in zip(p, y)], q[1], q[2], q[3] if len(q) > 3 else .75])
    zla = []
    for q in a['z']:
        L = LineString(q[0]); n = max(5, round(L.length / 2.6)); X = [L.interpolate(L.length * e / n).coords[0] for e in range(n + 1)]; y = [vy(x, z, 1) for x, z in X]; H0 = min(22, max(3, max(y[:3]))); lin = [max(.5, H0 * (1 - e / n) ** 1.05) for e in range(n + 1)]
        y = [min(max(v, l * .55), l * 1.35 + .4) if v > .3 else l for v, l in zip(y, lin)]; y[0] = H0
        for e in range(1, n + 1): y[e] = min(y[e], y[e - 1] + (.15 if len(q) > 3 and q[3] else 0))
        y[-1] = min(y[-1], .6); y[-2] = min(y[-2], y[-3] * .5 + .4); zla.append([[[round(x, 1), round(float(t), 1), round(z, 1)] for (x, z), t in zip(X, y)], q[1], q[2]])
    vez = [[*v[:4], v[4] if len(v) > 4 else 0, round(min(22, max(3.5, vy(v[0], v[1], 2) - 2.4 if vy(v[0], v[1], 2) > 7 else vy(v[0], v[1], 2))), 1)] for v in a['v']]
    mis = [[*m, round(max(2.5, min(12, vy(m[0], m[1], 3))), 1)] for m in a.get('m', [])]; stan = [[r1(q), round(float(np.nanpercentile(h[mk(q, 1) > 0], 98)), 1)] for q in a.get('s', [])]
    tob = [LineString([(x, z) for x, _, z in q[0]]).buffer(1.6) for q in rur] + [LineString([(x, z) for x, _, z in q[0]]).buffer(q[1] / 2 + .8) for q in zla] + [box(v[0] - v[2] / 2 - 1, v[1] - v[3] / 2 - 1, v[0] + v[2] / 2 + 1, v[1] + v[3] / 2 + 1) for v in vez] + [Point(m[0], m[1]).buffer(m[2] + 1) for m in mis]; tob = unary_union(tob) if tob else Polygon()
    stv = unary_union([Polygon(b['p']).buffer(0) for _, b in B]); bz = unary_union([Polygon(q[0]).buffer(0) for q in baz]) if baz else Polygon()
    # dlažba a piesok zo snímky
    s2 = cv2.resize(I, (4 * R, 4 * R), interpolation=cv2.INTER_AREA); s2 = cv2.medianBlur(s2, 5); f = s2.astype(int); hs = cv2.cvtColor(s2, cv2.COLOR_BGR2HSV); O2 = mk(a['o'], 2); niz = cv2.resize(h.astype(np.float32), (4 * R, 4 * R)) < 2.6
    svet = (hs[..., 2] > 128) & ~((f[..., 1] - f[..., 2] > 9) & (hs[..., 1] > 45)) & ~((f[..., 0] - f[..., 2] > 28)); pies = svet & (f[..., 2] - f[..., 0] > 42) & (hs[..., 2] > 170)
    def plochy(M, naj, zjed):
        M = cv2.morphologyEx((M & (O2 > 0)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); M = cv2.morphologyEx(M, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); C, hi = cv2.findContours(M, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); G = []
        for n, K_ in enumerate(C):
            if hi[0][n][3] >= 0 or cv2.contourArea(K_) < naj * 4: continue
            d = []; e = hi[0][n][2]
            while e >= 0:
                if cv2.contourArea(C[e]) > 4 * 25: d.append(C[e][:, 0] / 2 - R)
                e = hi[0][e][0]
            G.append(Polygon(K_[:, 0] / 2 - R, d).buffer(0))
        if not G: return []
        U = unary_union(G).simplify(zjed).buffer(0); von = []; za = [U]
        while za:  # bez dier: kus s dierou sa rozreže cez jej stred
            g = za.pop()
            if hasattr(g, 'geoms'): za += list(g.geoms); continue
            if g.geom_type != 'Polygon' or g.area < naj * .5: continue
            if not g.interiors: von.append(r1(list(g.exterior.coords)[:-1])); continue
            x = Polygon(g.interiors[0]).centroid.x; a_, b_, c_, d_ = g.bounds; za += [g.intersection(box(a_ - 1, b_ - 1, x, d_ + 1)), g.intersection(box(x, b_ - 1, c_ + 1, d_ + 1))]
        return von
    zak = np.zeros_like(O2)
    for q in baz: zak |= mk(q[0], 2, 4)  # okolo bazéna je vždy dlažba
    piesok = [q for q in plochy(pies & niz, 90, .7) if Polygon(q).buffer(0).area / max(1, Polygon(q).minimum_rotated_rectangle.area) > .72 and not Polygon(q).buffer(0).intersects(bz)]
    ps = unary_union([Polygon(q).buffer(0) for q in piesok]) if piesok else Polygon(); dl = plochy((svet & niz) | (zak > 0), 30, .8)
    # stromy: vrcholy zelených miest vyšších ako 2,5 m
    hz = cv2.GaussianBlur(h.astype(np.float32), (0, 0), 1.1); kand = (pl > 0) & (h > 2.5) & (h < 32) & zel & (bm == 0) & (vm == 0); top = hz >= cv2.dilate(hz, np.ones((7, 7), np.uint8)) - 1e-4; st = []; TY_ = a['t']; HT = {0: 16, 1: 17, 2: 14, 3: 8.6, 4: 2.4, 5: 15, 6: 13, 8: 21, 9: 16, 11: 14, 14: 18, 17: 13, 18: 15, 19: 15.5}
    for r, c in sorted(zip(*np.nonzero(kand & top)), key=lambda q: -h[q]):
        x, z, v = c - R + .5, r - R + .5, float(h[r, c])
        if tob.distance(Point(x, z)) < 1 or any((x - s[0]) ** 2 + (z - s[1]) ** 2 < max(3.2, .3 * min(v, s[4])) ** 2 for s in st) or stv.distance(Point(x, z)) < 2: continue
        q = (int(x * 7) * 31 + int(z * 11) * 17) % 100; jas = H1[r, c].mean(); t = TY_[0 if q < 40 else 1 if q < 65 else 2 if q < 82 else 3 if q < 94 else -1]
        if v < 5: t = 4 if v < 3.4 else 3
        s = min(1.5, max(.35, v / HT.get(t, 14))); st.append([round(x, 1), round(z, 1), t, round(s, 2), v])
        if len(st) >= 420: break
    # ležadlá v radoch okolo bazénov na dlažbe aj tráve
    leh = []; sln = []; stz = unary_union([Point(s[0], s[1]).buffer(.9) for s in st]) if st else Polygon()
    for q, _ in baz:
        g = Polygon(q).buffer(0)
        if g.area < 40 or g.geom_type != 'Polygon': continue
        n0 = len(leh)
        for od in ([3.4] if g.area < 250 else [3.4, 8]):
            E = g.buffer(od).exterior; s = 1.; n = 0
            while s < E.length - 1 and len(leh) < 230 and len(leh) - n0 < 44:
                p = E.interpolate(s); e = E.interpolate(s + .3); ux, uz = (e.x - p.x) / .3, (e.y - p.y) / .3; n += 1; m = Point(p.x, p.y).buffer(1.15)
                if P.contains(m) and not any(m.intersects(Y) for Y in (bz, stv, tob, stz, ps)) and n % 9 < 7:
                    leh.append([round(p.x, 1), round(p.y, 1), round(math.atan2(uz, ux), 2)])
                    if n % 9 == 3: sln.append([round(p.x + uz * 1.5, 1), round(p.y - ux * 1.5, 1)])
                s += 1.15
    # rovina areálu z pásov, terén mimo hranice sa nemení
    pas = []
    if roz:
        for (r, x), y in ur.items():
            if P.intersects(box(x * 12 - R, r * 12 - R, x * 12 - R + 12, r * 12 - R + 12)) and P.contains(Point(x * 12 - R + 6, r * 12 - R + 6)):
                if pas and pas[-1][2] == r * 12 - R and pas[-1][1] == x * 12 - R and pas[-1][4] == y: pas[-1][1] += 12
                else: pas.append([x * 12 - R, x * 12 - R + 12, r * 12 - R, r * 12 - R + 12, y])
    x0, z0, x1, z1 = P.bounds; z = z0
    while z < z1 and not roz:
        g = P.intersection(box(x0 - 1, z, x1 + 1, z + 12))
        for G in getattr(g, 'geoms', [g]):
            if G.geom_type == 'Polygon' and G.area > 20: b = G.buffer(-1.5).bounds if G.area > 200 else G.bounds; pas.append([round(b[0]), round(b[2]), round(z), round(min(z + 12, z1)), 0])
        z += 12
    tr_ = []
    for q, _ in sorted(baz, key=lambda q: -Polygon(q[0]).buffer(0).area)[:4]:
        E = Polygon(q).buffer(2).simplify(.6); E = list(E.exterior.coords) if E.geom_type == 'Polygon' else []; L = []
        for p in E + E[:1]:
            if P.contains(Point(p)) and stv.distance(Point(p)) > .5 and tob.distance(Point(p)) > .3 and (not L or not LineString([L[-1], p]).intersects(unary_union([stv, tob, bz]))): L.append(p)
            elif len(L) > 3: break
            else: L = []
        if len(L) > 3: tr_.append({'k': 'k', 'p': r1(L)})
    json.dump({'trasy': tr_, 'para': [r1([Polygon(q[0]).buffer(0).representative_point().coords[0]])[0] for q in baz[:6]]}, open(W + i + '_trasy.json', 'w'))
    out = {'n': a['n'], 'lo': lo, 'la': la, 'nm': round(T, 1), 'o': a['o'], 'b': bud, 'v': baz, 'r': rur, 'z': zla, 'w': vez, 'm': mis, 's': stan, 'd': dl, 'q': piesok, 't': [v for s in st for v in s[:4]], 'l': [v for q in leh for v in q], 'sl': [v for q in sln for v in q], 'p': a['p'], 'y': pas}
    print('  budov', len(bud), 'častí', sum(len(b.get('n', [])) for b in bud), 'bazénov', len(baz), 'dlažba', len(dl), sum(map(len, dl)), 'piesok', len(piesok), 'stromov', len(st), 'ležadiel', len(leh), 'kB', round(len(json.dumps(out, separators=(',', ':'))) / 1024, 1), 'veže', [v[5] for v in vez], 'rúry', [q[0][0][1] for q in rur], 'žľaby', [q[0][0][1] for q in zla]); return SK.get(i, i), out

if __name__ == '__main__':
    import concurrent.futures as cf; L = sys.argv[1:] or list(A); D = json.load(open(KAM)) if os.path.exists(KAM) else {}
    with cf.ProcessPoolExecutor(4) as p: D.update(dict(p.map(model, L)))
    json.dump({SK.get(i, i): D[SK.get(i, i)] for i in A if SK.get(i, i) in D}, open(KAM, 'w'), ensure_ascii=False, separators=(',', ':')); print('spolu kB', os.path.getsize(KAM) // 1024)
    F = os.path.join(os.path.dirname(KAM), '../../areal-trasy.json'); X = json.load(open(F)); X.update({A[i]['n']: q for i in L if (q := json.load(open(W + i + '_trasy.json')))['trasy']}); json.dump(X, open(F, 'w'), ensure_ascii=False, separators=(',', ':'))
