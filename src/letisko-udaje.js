// Letisko Ružomberok v Liskovej: vzťažný bod, osi dráh a hranica z OpenStreetMap. Používa ho model areálu, lety, rogalo aj misie.
/** stred hangára v metroch od vzťažného bodu letiska [východ, sever] a smer osi x v scéne (z = juh) */
export const REF = [19.3686, 49.0855], HANGAR = [-507, -507.1], OS = [0.9596, -0.2814];
/** bod [východ, sever] od vzťažného bodu → súradnice stavby [x, z] */
export const doStavby = ([E, N]) => { const x = E - HANGAR[0], z = HANGAR[1] - N; return [x * OS[0] + z * OS[1], -x * OS[1] + z * OS[0]]; };
/** dráhy v metroch od vzťažného bodu: osi od prahu na západe po prah na východe */
export const DRAHY = [{ meno: '06R/24L', a: [-389.4, -250.9], b: [425.3, 208.7], w: 40 }, { meno: '06L/24R', a: [-414.9, -213.2], b: [407.6, 246.1], w: 40 }];
export const HRANICA = [[-618.2, -387.2], [-575.5, -507.3], [-561.2, -547.4], [-479.2, -522.4], [-477.6, -521.9], [-435.3, -509], [-478.7, -365.4], [489.3, 171.4], [408.5, 297.2], [37.6, 82.7], [-475.1, -171.4], [-416.8, -274.7], [-495.8, -318.9]];
