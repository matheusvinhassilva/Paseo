// Fotos dos pontos (public/fotos), do Wikimedia Commons. A chave é o nome do ponto, igual ao do CSV.
// Pontos sem foto livre que valha a pena aparecem sem imagem. Onde o lugar não tem foto, vale a da rua ou do prédio.

export interface Foto {
  arquivo: string;
  autor: string;
  licenca: string;
  fonte: string;
}

export const FOTOS: Record<string, Foto> = {
  "Puerta del Sol e Km 0": { arquivo: "puerta-del-sol-e-km-0.webp", autor: "Alfredo Urdaci / PromoMadrid", licenca: "CC BY-SA 2.0", fonte: "https://commons.wikimedia.org/wiki/File:MADRID_100206_UDCI_023.jpg" },
  "Plaza Mayor": { arquivo: "plaza-mayor.webp", autor: "Sebastian Dubiel", licenca: "CC BY-SA 3.0 de", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_Mayor_de_Madrid_06.jpg" },
  "Mercado de San Miguel": { arquivo: "mercado-de-san-miguel.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Mercado_de_San_Miguel_2025.jpg" },
  "Edifício Metrópolis (Gran Vía)": { arquivo: "edificio-metropolis.webp", autor: "Discasto", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Edificio_Metr%C3%B3polis_(6_de_diciembre_de_2005,_Madrid).JPG" },
  "Mesquita do Cristo de la Luz": { arquivo: "mesquita-do-cristo-de-la-luz.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Cristo_de_la_Luz_2025_Fa%C3%A7ade.jpg" },
  "Catedral Primada de Toledo": { arquivo: "catedral-primada-de-toledo.webp", autor: "Michal Osmenda from Brussels, Belgium", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Cathedral_of_Toledo_(7079311505).jpg" },
  "Sinagoga Santa María la Blanca": { arquivo: "sinagoga-santa-maria-la-blanca.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Santa_Mar%C3%ADa_la_Blanca_-_Arcos.jpg" },
  "Monastério San Juan de los Reyes": { arquivo: "monasterio-san-juan-de-los-reyes.webp", autor: "Querubin Saldaña Sanchez", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Iglesia_del_monasterio_de_San_Juan_de_los_Reyes,_Toledo,_Espa%C3%B1a.jpg" },
  "Ponte de San Martín": { arquivo: "ponte-de-san-martin.webp", autor: "Arturormk", licenca: "CC BY-SA 3.0 es", fonte: "https://commons.wikimedia.org/wiki/File:Puente_de_San_Mart%C3%ADn_(Toledo)_2011-05-27.jpg" },
  "Puerta de Alcalá": { arquivo: "puerta-de-alcala.webp", autor: "Fernando Pascullo", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Puerta_de_Alcal%C3%A1_2025.jpg" },
  "Aqueduto de Segóvia": { arquivo: "aqueduto-de-segovia.webp", autor: "Bernard Gagnon", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Aqueduct_of_Segovia_02.jpg" },
  "Catedral de Segóvia": { arquivo: "catedral-de-segovia.webp", autor: "McPolu", licenca: "CC BY-SA 2.0", fonte: "https://commons.wikimedia.org/wiki/File:La-catedral-de-Segovia-desde-el-aire.jpg" },
  "Alcázar de Segóvia": { arquivo: "alcazar-de-segovia.webp", autor: "Ángel Sanz de Andrés", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_Oto%C3%B1o_Alc%C3%A1zar_de_Segovia.jpg" },
  "Museu do Prado": { arquivo: "museu-do-prado.webp", autor: "Emilio J. Rodríguez Posada", licenca: "CC BY-SA 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Museo_del_Prado_2016_(25185969599).jpg" },
  "Mirante do Palácio de Cibeles": { arquivo: "mirante-do-palacio-de-cibeles.webp", autor: "Carlos Delgado", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Palacio_de_Comunicaciones_-_46.jpg" },
  "Museu Thyssen-Bornemisza": { arquivo: "museu-thyssen-bornemisza.webp", autor: "Luis García (Zaqarbal)", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Museo_Thyssen-Bornemisza_(Madrid)_07.jpg" },
  "Catedral de la Almudena": { arquivo: "catedral-de-la-almudena.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Almudena_2022_-_overview.jpg" },
  "Palácio Real": { arquivo: "palacio-real.webp", autor: "Tim Adams", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Palacio_Real_de_Madrid_Julio_2016_(cropped).jpg" },
  "Templo de Debod": { arquivo: "templo-de-debod.webp", autor: "https://www.flickr.com/photos/jiuguangw", licenca: "CC BY-SA 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Templo_de_Debod_in_Madrid.jpg" },
  "Basílica de San Vicente": { arquivo: "basilica-de-san-vicente.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Basilica_de_San_Vicente,_Avila-HDR.jpg" },
  "Catedral de Ávila": { arquivo: "catedral-de-avila.webp", autor: "Fernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Avila_Cathedral_2023_-_West_fa%C3%A7ade.jpg" },
  "Muralha (Puerta del Alcázar)": { arquivo: "muralha.webp", autor: "Pelayo2", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:%C3%81vila_24-8-2002.jpg" },
  "Mirador de los Cuatro Postes": { arquivo: "mirador-de-los-cuatro-postes.webp", autor: "Aloriel", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Cuatro_postes_avila.jpg" },
  "Estádio Santiago Bernabéu": { arquivo: "estadio-santiago-bernabeu.webp", autor: "MottaW", licenca: "CC BY 4.0", fonte: "https://commons.wikimedia.org/wiki/File:M-estadio-santiago-bernabeu-diciembre-2024-a.jpg" },
  "Lago do Retiro": { arquivo: "lago-do-retiro.webp", autor: "Dodo", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Monumento_a_Alfonso_XII_del_retiro_grande.jpg" },
  "El Rastro (Plaza de Cascorro)": { arquivo: "el-rastro.webp", autor: "Javier Perez Montes", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Rastro_-_Ribera_de_Curtidores_-_Madrid_01.jpg" },
  "Museu Reina Sofía": { arquivo: "museu-reina-sofia.webp", autor: "Kostas Limitsios", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Fachada_del_Museo_Reina_Sof%C3%ADa.jpg" },
  "Puerta de Bisagra": { arquivo: "puerta-de-bisagra.webp", autor: "King of Hearts", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Puerta_de_Bisagra_Toledo_June_2016.jpg" },
  "Parque Europa": { arquivo: "parque-europa.webp", autor: "Rodelar", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Parque_Europa,_Torrej%C3%B3n_de_Ardoz,_Torre_Eiffel.jpg" },
  "Hotel CH Bueno (Fuencarral 10)": { arquivo: "hotel-ch-bueno.webp", autor: "Luis García (Zaqarbal)", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Calle_de_Fuencarral_(Madrid)_01.jpg" },
  "Chocolatería San Ginés": { arquivo: "chocolateria-san-gines.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_-_Chocolater%C3%ADa_San_Gin%C3%A9s_5.jpg" },
  "Casita-Museo Ratón Pérez": { arquivo: "casita-museo-raton-perez.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_-_Casita-Museo_del_Rat%C3%B3n_P%C3%A9rez_(Arenal_8).jpg" },
  "Estação Puerta de Atocha": { arquivo: "estacao-puerta-de-atocha.webp", autor: "Felipe Gabaldón", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Jard%C3%ADn_Tropical_de_la_Estaci%C3%B3n_de_Atocha_(5374990367).jpg" },
  "Estação de Toledo": { arquivo: "estacao-de-toledo.webp", autor: "Américo Toledano", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_tren_de_Toledo_010.JPG" },
  "Plaza de Zocodover": { arquivo: "plaza-de-zocodover.webp", autor: "Palickap", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Toledo,_Plaza_Zocodover_01.jpg" },
  "Igreja dos Jesuítas (San Ildefonso)": { arquivo: "igreja-dos-jesuitas.webp", autor: "Javi Guerra Hernando", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Toledo-Iglesia_de_los_Jesu%C3%ADtas_(San_Ildefonso)-1.jpg" },
  "Igreja de Santo Tomé": { arquivo: "igreja-de-santo-tome.webp", autor: "D.Rovchak", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Iglesia_de_Santo_Tom%C3%A9_en_Toledo.jpg" },
  "El Tigre (Chueca)": { arquivo: "el-tigre.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_-_Plaza_de_Chueca_2.jpg" },
  "Torres Kio": { arquivo: "torres-kio.webp", autor: "Fernando Losada Rodríguez", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Puerta_de_Europa.001_-_Madrid.JPG" },
  "Nuevos Ministerios": { arquivo: "nuevos-ministerios.webp", autor: "Enrique Dans from Madrid (Spain).", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Nuevos_Ministerios_(Madrid)_01.jpg" },
  "Casa Dani (Mercado de la Paz)": { arquivo: "casa-dani.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_-_Mercado_de_la_Paz_02.jpg" },
  "Calle Serrano": { arquivo: "calle-serrano.webp", autor: "Javier Perez Montes", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Navidad_-_Calle_de_Serrano_-_Madrid_-_01.jpg" },
  "Rooftop Círculo de Bellas Artes": { arquivo: "rooftop-circulo-de-bellas-artes.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_-_C%C3%ADrculo_de_Bellas_Artes,_Azotea_05.jpg" },
  "Estação Segovia-Guiomar": { arquivo: "estacao-segovia-guiomar.webp", autor: "Zarateman", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Segovia_-_Estacion_Guiomar_04.JPG" },
  "Casa de los Picos": { arquivo: "casa-de-los-picos.webp", autor: "Bernard Gagnon", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Casa_de_los_Picos,_Segovia.jpg" },
  "Plaza Mayor de Segóvia": { arquivo: "plaza-mayor-de-segovia.webp", autor: "Emilio J. Rodríguez Posada", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_Mayor_de_Segovia_en_marzo_de_2022_22.jpg" },
  "Edifício Telefónica (Gran Vía)": { arquivo: "edificio-telefonica.webp", autor: "Lev from Spain", licenca: "CC BY-SA 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Edificio_Telef%C3%B3nica_(Gran_V%C3%ADa_28,_Madrid)_01.jpg" },
  "Plaza del Dos de Mayo": { arquivo: "plaza-del-dos-de-mayo.webp", autor: "Nicolas Vigier from Paris, France", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_del_Dos_de_Mayo,_Madrid.jpg" },
  "Calle Cava Baja (tapas)": { arquivo: "calle-cava-baja.webp", autor: "Javier Pérez Montes", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Fiestas_de_la_Paloma_2023_-_Calle_de_la_Cava_Baja_-_Madrid_04.jpg" },
  "80 Grados (Castellana)": { arquivo: "80-grados.webp", autor: "Álvaro Ibáñez from Spain", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Paseo_de_la_Castellana_(Madrid)_23.jpg" },
  "El Anciano Rey de los Vinos": { arquivo: "el-anciano-rey-de-los-vinos.webp", autor: "Tamorlan", licenca: "CC BY 3.0", fonte: "https://commons.wikimedia.org/wiki/File:El_anciano_Rey_de_los_Vinos_(Madrid).jpg" },
  "Plaza de la Villa": { arquivo: "plaza-de-la-villa.webp", autor: "Carlos Delgado", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_de_la_Villa_-_08.jpg" },
  "360º Rooftop (Plaza de España)": { arquivo: "360o-rooftop.webp", autor: "Javier Pérez Montes", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_de_Espa%C3%B1a_Noviembre_2021.jpg" },
  "Estação Príncipe Pío": { arquivo: "estacao-principe-pio.webp", autor: "Luis García (Zaqarbal)", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Pr%C3%ADncipe_P%C3%ADo_(Madrid)_01.jpg" },
  "Estação de Ávila": { arquivo: "estacao-de-avila.webp", autor: "Aliance", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_%C3%81vila2.jpg" },
  "Plaza del Mercado Chico": { arquivo: "plaza-del-mercado-chico.webp", autor: "Jl FilpoC", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Plaza_del_Mercado_Chico_(%C3%81vila).jpg" },
  "Honest Greens Gran Vía 52": { arquivo: "honest-greens-gran-via-52.webp", autor: "Felipe Gabaldón", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Gran_V%C3%ADa_(Madrid)_1.jpg" },
  "Primark Gran Vía": { arquivo: "primark-gran-via.webp", autor: "Enric", licenca: "CC BY 4.0", fonte: "https://commons.wikimedia.org/wiki/File:130_Primark,_Gran_V%C3%ADa_32_(Madrid),_antics_magatzems_Madrid-Par%C3%ADs.jpg" },
  "El Corte Inglés Callao": { arquivo: "el-corte-ingles-callao.webp", autor: "Diario de Madrid", licenca: "CC BY 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Edificio_de_El_Corte_Ingl%C3%A9s_en_Callao.jpg" },
  "Tablao La Carmela": { arquivo: "tablao-la-carmela.webp", autor: "Gerda Arendt", licenca: "CC0", fonte: "https://commons.wikimedia.org/wiki/File:Flamenco,_Madrid,_clapping.jpg" },
  "Mercado de San Antón": { arquivo: "mercado-de-san-anton.webp", autor: "Earlyspatz", licenca: "CC BY-SA 4.0", fonte: "https://commons.wikimedia.org/wiki/File:Mercado_de_San_Anton_during_World_Pride.jpg" },
  "Aeroporto T4": { arquivo: "aeroporto-t4.webp", autor: "Diego Delso", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Terminal_4_del_aeropuerto_de_Madrid-Barajas,_Espa%C3%B1a,_2013-01-09,_DD_08.jpg" },
  "Casa Macareno": { arquivo: "casa-macareno.webp", autor: "Asqueladd", licenca: "CC BY-SA 3.0", fonte: "https://commons.wikimedia.org/wiki/File:Calle_de_San_Vicente_Ferrer.JPG" },
  "Estação Chamartín": { arquivo: "estacao-chamartin.webp", autor: "M.Peinado", licenca: "CC BY 2.0", fonte: "https://commons.wikimedia.org/wiki/File:Madrid_chamartin.jpg" },
};

export const fotoDoPonto = (nome: string): Foto | undefined => FOTOS[nome];

export const urlFoto = (foto: Foto) => `./fotos/${foto.arquivo}`;
