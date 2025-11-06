import { CitationType } from './types';
import type { CitationTypeConfig } from './types';

export const CITATION_TYPE_CONFIG: Record<CitationType, CitationTypeConfig> = {
  [CitationType.BookOneAuthor]: {
    label: 'Libro (un autor)',
    fields: [
      { name: 'lastName', label: 'Apellidos del Autor', placeholder: 'GUZMÁN BRITO' },
      { name: 'firstName', label: 'Nombre del Autor', placeholder: 'Alejandro' },
      { name: 'year', label: 'Año de Publicación', placeholder: '2005' },
      { name: 'title', label: 'Título del Libro', placeholder: 'De las donaciones entre vivos...' },
      { name: 'volume', label: 'Tomo/Volumen (Opcional)', placeholder: 'I' },
      { name: 'city', label: 'Ciudad', placeholder: 'Santiago' },
      { name: 'publisher', label: 'Editorial', placeholder: 'Editorial LexisNexis' },
      { name: 'edition', label: 'Edición (si no es la primera)', placeholder: 'segunda' },
    ],
  },
  [CitationType.BookTwoThreeAuthors]: {
    label: 'Libro (2 o 3 autores)',
    fields: [
      { name: 'authors', label: 'Autores (Apellido1 Nombre1, Apellido2 Nombre2)', placeholder: 'SANCHO IZQUIERDO Miguel, HERVADA XIBERTA Javier' },
      { name: 'year', label: 'Año de Publicación', placeholder: '1980' },
      { name: 'title', label: 'Título del Libro', placeholder: 'Compendio de Derecho natural' },
      { name: 'volume', label: 'Tomo/Volumen (Opcional)', placeholder: 'I' },
      { name: 'city', label: 'Ciudad', placeholder: 'Pamplona' },
      { name: 'publisher', label: 'Editorial', placeholder: 'Ediciones Universidad de Navarra' },
    ],
  },
  [CitationType.BookMoreThanThreeAuthors]: {
    label: 'Libro (4 o más autores)',
    fields: [
      { name: 'firstAuthorLastName', label: 'Apellidos Primer Autor', placeholder: 'CRUCHAGA TOCORNAL' },
      { name: 'firstAuthorFirstName', label: 'Nombre Primer Autor', placeholder: 'Manuel' },
      { name: 'year', label: 'Año de Publicación', placeholder: '1944' },
      { name: 'title', label: 'Título del Libro', placeholder: 'Derecho internacional' },
      { name: 'volume', label: 'Tomo/Volumen (Opcional)', placeholder: 'I' },
      { name: 'city', label: 'Ciudad', placeholder: 'Santiago' },
      { name: 'publisher', label: 'Editorial', placeholder: 'Editorial Nascimento' },
    ],
  },
  [CitationType.JournalArticle]: {
    label: 'Artículo de Revista',
    fields: [
      { name: 'lastName', label: 'Apellidos del Autor', placeholder: 'GONZÁLEZ CASTILLO' },
      { name: 'firstName', label: 'Nombre del Autor', placeholder: 'Joel' },
      { name: 'year', label: 'Año de Publicación', placeholder: '2006' },
      { name: 'title', label: 'Título del Artículo', placeholder: 'La fundamentación de las sentencias...' },
      { name: 'journal', label: 'Nombre de la Revista', placeholder: 'Revista Chilena de Derecho' },
      { name: 'volume', label: 'Volumen', placeholder: '33' },
      { name: 'number', label: 'Número', placeholder: '1' },
      { name: 'pages', label: 'Páginas del artículo (inicio-fin)', placeholder: '93-107' },
    ],
  },
   [CitationType.WebNews]: {
    label: 'Noticia o Columna Web',
    fields: [
      { name: 'lastName', label: 'Apellidos del Autor', placeholder: 'PALEO' },
      { name: 'firstName', label: 'Nombre del Autor', placeholder: 'Daniela' },
      { name: 'year', label: 'Año de Publicación', placeholder: '2021' },
      { name: 'title', label: 'Título', placeholder: 'Las dudas que genera la idea de...' },
      { name: 'site', label: 'Nombre del Sitio Web', placeholder: 'Emol' },
      { name: 'url', label: 'URL', placeholder: 'https://www.emol.com/...' },
      { name: 'consultDate', label: 'Fecha de Consulta (DD/MM/AAAA)', placeholder: '01/12/2021' },
    ],
  },
  [CitationType.Law]: {
    label: 'Ley no codificada',
    fields: [
        { name: 'country', label: 'País', placeholder: 'CHILE' },
        { name: 'lawNumber', label: 'Número de Ley', placeholder: '21.171' },
        { name: 'description', label: 'Denominación / Descripción', placeholder: 'Modifica la Ley N° 4.808...' },
        { name: 'publishDate', label: 'Fecha de Publicación (DD/MM/AAAA)', placeholder: '22/08/2019' },
    ],
  },
   [CitationType.Constitution]: {
    label: 'Constitución',
    fields: [
        { name: 'country', label: 'País', placeholder: 'CHILE' },
        { name: 'title', label: 'Título', placeholder: 'Constitución Política de la República' },
        { name: 'publishDate', label: 'Fecha de Publicación (DD/MM/AAAA)', placeholder: '11/08/1980' },
    ],
  },
  [CitationType.JurisprudenceCS]: {
    label: 'Jurisprudencia (Corte Suprema)',
     fields: [
        { name: 'court', label: 'Tribunal', placeholder: 'Corte Suprema' },
        { name: 'date', label: 'Fecha (DD/MM/AAAA)', placeholder: '23/03/2021' },
        { name: 'rol', label: 'Rol', placeholder: '131.140-2020' },
        { name: 'procedure', label: 'Tipo de Procedimiento', placeholder: 'protección' },
        { name: 'caseName', label: 'Nombre del Caso (Opcional)', placeholder: 'BROWN V. BOARD OF EDUCATION' },
    ],
  }
};

export const CATEGORIZED_CITATION_TYPES = [
  {
    label: 'Fuentes Bibliográficas',
    options: [
      { value: CitationType.BookOneAuthor, label: 'Libro (un autor)' },
      { value: CitationType.BookTwoThreeAuthors, label: 'Libro (2 o 3 autores)' },
      { value: CitationType.BookMoreThanThreeAuthors, label: 'Libro (4 o más autores)' },
      { value: CitationType.JournalArticle, label: 'Artículo de Revista' },
    ]
  },
  {
    label: 'Fuentes Legales y Jurisprudenciales',
    options: [
      { value: CitationType.Law, label: 'Ley no codificada' },
      { value: CitationType.Constitution, label: 'Constitución' },
      { value: CitationType.JurisprudenceCS, label: 'Jurisprudencia (Corte Suprema)' },
    ]
  },
  {
    label: 'Otras Fuentes',
    options: [
      { value: CitationType.WebNews, label: 'Noticia o Columna Web' },
    ]
  }
];
