/* Spots del resto de Canarias (BORRADOR, a verificar). Cada spot lleva "island". */
SPOTS.forEach((s) => { s.island = 'Fuerteventura'; });
(function () {
  const A = (island, id, name, zone, lat, lon, facing, exp, type, bottom, tide, swell, wave, min, max, wind, from, to) =>
    SPOTS.push({ id, name, zone, lat, lon, facing, exp, type, bottom, tide, swell, wave, min, max, wind, from, to, island });
  // Lanzarote
  A('Lanzarote', 'quemao', 'El Quemao', 'Oeste (La Santa)', 29.0, -13.65, 300, ['advanced'], 'reef', 'reef', 'mid_high', 300, 'left', 1.5, 4, 90, 10, 3);
  A('Lanzarote', 'la-santa', 'La Santa Isla', 'Norte (La Santa)', 29.003, -13.665, 340, ['intermediate', 'advanced'], 'reef', 'reef', 'all', 330, 'right', 1, 3, 150, 10, 3);
  A('Lanzarote', 'famara', 'Famara', 'Noroeste (Famara)', 29.05, -13.565, 300, ['beginner', 'intermediate'], 'beach', 'sand', 'all', 300, 'left_right', 0.8, 3, 100, 9, 4);
  A('Lanzarote', 'reducto', 'El Reducto', 'Este (Arrecife)', 28.955, -13.545, 110, ['beginner', 'intermediate'], 'beach', 'sand', 'mid_high', 90, 'left_right', 0.8, 2, 270, 10, 4);
  // Gran Canaria
  A('Gran Canaria', 'confital', 'El Confital', 'Norte (Las Palmas)', 28.1675, -15.4425, 350, ['advanced'], 'reef', 'reef', 'mid', 340, 'left_right', 1.5, 4, 180, 10, 3);
  A('Gran Canaria', 'cicer', 'La Cícer', 'Oeste (Las Canteras)', 28.137, -15.437, 280, ['beginner', 'intermediate'], 'beach', 'sand', 'mid_high', 290, 'left_right', 0.8, 2.5, 100, 10, 4);
  A('Gran Canaria', 'sardina', 'Sardina del Norte', 'Noroeste', 28.15, -15.705, 340, ['intermediate', 'advanced'], 'reef', 'reef', 'mid', 340, 'right', 1, 3, 180, 10, 3);
  A('Gran Canaria', 'pozo-izquierdo', 'Pozo Izquierdo', 'Este', 27.82, -15.43, 90, ['advanced'], 'reef', 'reef', 'all', 110, 'left_right', 1, 3, 270, 6, 10);
  A('Gran Canaria', 'playa-ingles', 'Playa del Inglés', 'Sur', 27.745, -15.575, 180, ['beginner', 'intermediate'], 'beach', 'sand', 'all', 190, 'left_right', 0.8, 2, 0, 5, 10);
  // Tenerife
  A('Tenerife', 'medano', 'El Médano', 'Sur', 28.045, -16.54, 180, ['beginner', 'intermediate'], 'beach', 'sand', 'all', 190, 'left_right', 0.8, 2.5, 0, 5, 10);
  A('Tenerife', 'americas', 'Las Américas', 'Suroeste', 28.058, -16.735, 220, ['intermediate', 'advanced'], 'reef', 'reef', 'mid', 220, 'left', 1, 3, 40, 5, 10);
  A('Tenerife', 'punta-brava', 'Punta Brava', 'Norte (Puerto de la Cruz)', 28.41, -16.55, 340, ['intermediate', 'advanced'], 'reef', 'reef', 'mid', 340, 'left_right', 1, 3, 180, 10, 3);
  A('Tenerife', 'bajamar', 'Bajamar', 'Norte', 28.555, -16.34, 350, ['intermediate', 'advanced'], 'reef', 'reef', 'mid_high', 340, 'right', 1, 3, 180, 10, 3);
  A('Tenerife', 'socorro', 'El Socorro', 'Norte', 28.43, -16.385, 20, ['advanced'], 'reef_beach', 'sand_rock', 'mid', 0, 'left_right', 1, 3, 200, 10, 3);
  A('Tenerife', 'almaciga', 'Almáciga', 'Noreste (Anaga)', 28.563, -16.17, 40, ['intermediate'], 'beach', 'sand_rock', 'all', 20, 'left_right', 1, 3, 220, 10, 3);
  // La Palma
  A('La Palma', 'cancajos', 'Los Cancajos', 'Este', 28.645, -17.765, 90, ['beginner', 'intermediate'], 'beach', 'sand_rock', 'mid', 60, 'left_right', 0.8, 2, 270, 10, 3);
  A('La Palma', 'tazacorte', 'Tazacorte', 'Oeste', 28.645, -17.935, 270, ['beginner', 'intermediate'], 'beach', 'sand', 'all', 290, 'left_right', 0.8, 2, 90, 10, 3);
  // La Gomera
  A('La Gomera', 'valle-gran-rey', 'La Puntilla (Valle Gran Rey)', 'Suroeste', 28.093, -17.345, 240, ['intermediate'], 'reef_beach', 'sand_rock', 'mid', 250, 'left_right', 0.8, 2.5, 90, 10, 3);
  A('La Gomera', 'playa-santiago', 'Playa de Santiago', 'Sur', 28.01, -17.2, 180, ['intermediate'], 'beach', 'sand_rock', 'mid', 190, 'left_right', 0.8, 2, 0, 5, 10);
  // El Hierro
  A('El Hierro', 'pozo-salud', 'Pozo de la Salud', 'Este', 27.755, -17.945, 110, ['advanced'], 'reef', 'reef', 'mid', 110, 'left_right', 1, 3, 270, 10, 3);
  A('El Hierro', 'tamaduste', 'Tamaduste', 'Noreste', 27.82, -17.905, 20, ['intermediate'], 'reef', 'reef', 'mid_high', 10, 'left_right', 1, 2.5, 200, 10, 3);
})();
const ISLANDS = {
  'Todas': { c: [28.3, -15.6], z: 7 },
  'Lanzarote': { c: [29.03, -13.6], z: 10 }, 'Fuerteventura': { c: [28.38, -14.02], z: 9.25 },
  'Gran Canaria': { c: [27.96, -15.6], z: 10 }, 'Tenerife': { c: [28.3, -16.55], z: 10 },
  'La Gomera': { c: [28.1, -17.14], z: 11 }, 'La Palma': { c: [28.68, -17.85], z: 10.5 }, 'El Hierro': { c: [27.75, -18.0], z: 11 },
};
const MUNIS_EXTRA = [
  { name: 'Arrecife', lat: 28.963, lon: -13.547 }, { name: 'Las Palmas', lat: 28.124, lon: -15.436 }, { name: 'Maspalomas', lat: 27.76, lon: -15.586 },
  { name: 'Santa Cruz de Tenerife', lat: 28.468, lon: -16.254 }, { name: 'Adeje', lat: 28.12, lon: -16.726 }, { name: 'Santa Cruz de La Palma', lat: 28.683, lon: -17.764 },
  { name: 'San Sebastián de La Gomera', lat: 28.092, lon: -17.113 }, { name: 'Valverde', lat: 27.806, lon: -17.915 },
];

/* Resguardo de cada spot: [factor de altura 0-1, tope de periodo en s]. El modelo de oleaje no distingue spots cercanos ni bahias. */
(function () {
  const T = {"derecha-alemanes":[0.95],"izquierda-alemanes":[0.95],"bristol":[0.85],"el-hierro":[0.8],"flag-beach":[0.55,9],"lobos-puertito":[0.5,8],"bajo-del-medio":[1],"majanicho":[0.9],"punta-ballena":[1],"los-lagos":[0.7,10],"piedra-playa":[0.7,10],"playa-del-castillo":[0.6,10],"el-cotillo-izquierda":[1],"el-cotillo-derecha":[1],"la-concha":[0.35,8],"ajuy":[0.9],"playa-esquinzo-tindaya":[1],"esquinzo":[0.6,10],"playa-del-viejo-rey":[1],"la-pared":[1],"costa-calma":[0.55,9],"sotavento":[0.45,8],"playa-del-matorral":[0.55,9],"playa-barca":[0.55,9],"cofete":[1],"punta-jandia":[1],"tarajalejo":[0.45,8],"gran-tarajal":[0.45,8],"pozo-negro":[0.6,9],"el-burro":[0.35,6],"quemao":[1],"la-santa":[0.9],"famara":[1],"reducto":[0.5,8],"confital":[0.9],"cicer":[0.55,9],"sardina":[0.9],"pozo-izquierdo":[0.9],"playa-ingles":[0.6,9],"medano":[0.6,9],"americas":[0.75,10],"punta-brava":[0.9],"bajamar":[0.85],"socorro":[0.95],"almaciga":[0.85],"cancajos":[0.55,8],"tazacorte":[0.55,9],"valle-gran-rey":[0.55,9],"playa-santiago":[0.5,8],"pozo-salud":[0.75],"tamaduste":[0.55,8]};
  SPOTS.forEach((s) => { const t = T[s.id]; if (t) { s.shelter = t[0]; if (t[1]) s.pcap = t[1]; else delete s.pcap; } });
})();

/* Viento ideal (offshore): de tierra hacia el mar = orientacion del spot + 180 grados. */
(function () {
  const WIND = {"playa-esquinzo-tindaya":90,"derecha-alemanes":157,"izquierda-alemanes":180,"bristol":180,"el-hierro":190,"flag-beach":210,"lobos-puertito":160,"bajo-del-medio":180,"majanicho":157,"punta-ballena":160,"los-lagos":150,"piedra-playa":130,"playa-del-castillo":120,"el-cotillo-izquierda":100,"el-cotillo-derecha":100,"la-concha":90,"ajuy":90,"esquinzo":350,"playa-del-viejo-rey":100,"la-pared":110,"costa-calma":300,"sotavento":300,"playa-del-matorral":0,"playa-barca":20,"cofete":60,"punta-jandia":70,"tarajalejo":300,"gran-tarajal":290,"pozo-negro":270,"el-burro":210,"quemao":120,"la-santa":160,"famara":120,"reducto":290,"confital":170,"cicer":100,"sardina":160,"pozo-izquierdo":270,"playa-ingles":0,"medano":0,"americas":40,"punta-brava":160,"bajamar":170,"socorro":200,"almaciga":220,"cancajos":270,"tazacorte":90,"valle-gran-rey":60,"playa-santiago":0,"pozo-salud":290,"tamaduste":200};
  SPOTS.forEach((s) => { if (WIND[s.id] !== undefined) s.wind = WIND[s.id]; });
})();
SPOTS.forEach((s) => { if (s.id === 'izquierda-alemanes') s.wind = 157; });   // igual que la Derecha de Alemanes (S-SE)

/* Swell ideal (direccion de la que viene): la orientacion del spot, girada hasta 40 grados (los del oeste) hacia el NO-N (330),
   que es el oleaje dominante en Canarias, en los spots que miran al norte u oeste. */
(function () {
  const SWELL = {"playa-esquinzo-tindaya":310,"derecha-alemanes":335,"izquierda-alemanes":335,"bristol":340,"el-hierro":350,"flag-beach":30,"lobos-puertito":330,"bajo-del-medio":340,"majanicho":340,"punta-ballena":330,"los-lagos":330,"piedra-playa":330,"playa-del-castillo":330,"el-cotillo-izquierda":320,"el-cotillo-derecha":320,"la-concha":310,"ajuy":310,"esquinzo":170,"playa-del-viejo-rey":320,"la-pared":330,"costa-calma":120,"sotavento":120,"playa-del-matorral":180,"playa-barca":200,"cofete":240,"punta-jandia":250,"tarajalejo":120,"gran-tarajal":110,"pozo-negro":90,"el-burro":30,"quemao":330,"la-santa":330,"famara":330,"reducto":110,"confital":330,"cicer":320,"sardina":330,"pozo-izquierdo":90,"playa-ingles":180,"medano":180,"americas":220,"punta-brava":330,"bajamar":330,"socorro":0,"almaciga":40,"cancajos":90,"tazacorte":310,"valle-gran-rey":240,"playa-santiago":180,"pozo-salud":110,"tamaduste":0};
  SPOTS.forEach((s) => { if (SWELL[s.id] !== undefined) s.swell = SWELL[s.id]; });
})();

/* Correcciones de ubicacion: La Gomera, El Hierro y La Palma (coordenadas de OpenStreetMap) */
(function () {
  const UPD = {"valle-gran-rey":{"name":"La Puntilla (Valle Gran Rey)","lat":28.0896,"lon":-17.3396},"playa-santiago":{"lat":28.0297,"lon":-17.1918},"pozo-salud":{"lat":27.7562,"lon":-18.1044,"facing":270,"swell":310,"wind":90},"tamaduste":{"lat":27.825,"lon":-17.8952},"socorro":{"lat":28.3943,"lon":-16.6025,"zone":"Norte (Los Realejos)","facing":15,"swell":330,"wind":195}};
  SPOTS.forEach((s) => { if (UPD[s.id]) Object.assign(s, UPD[s.id]); });
  SPOTS.push(Object.assign({"id":"playa-nogales","name":"Playa Los Nogales","zone":"Este (Puntallana)","lat":28.76,"lon":-17.7402,"facing":60,"exp":["beginner","intermediate"],"type":"beach","bottom":"sand_rock","tide":"mid","swell":60,"wave":"left_right","min":0.8,"max":2.5,"wind":240,"from":10,"to":3,"shelter":0.7,"pcap":11}, { island: 'La Palma' }));
})();
