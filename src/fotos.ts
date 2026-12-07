// Fotos das atrações principais (public/fotos), do Wikimedia Commons. A chave é o nome do ponto, igual ao do CSV.
// Pontos sem foto aqui (hotel, estações, restaurantes, lojas) aparecem sem imagem.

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
};

export const fotoDoPonto = (nome: string): Foto | undefined => FOTOS[nome];

export const urlFoto = (foto: Foto) => `./fotos/${foto.arquivo}`;
