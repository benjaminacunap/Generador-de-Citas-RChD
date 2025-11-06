export enum CitationType {
  BookOneAuthor = 'BookOneAuthor',
  BookTwoThreeAuthors = 'BookTwoThreeAuthors',
  BookMoreThanThreeAuthors = 'BookMoreThanThreeAuthors',
  JournalArticle = 'JournalArticle',
  WebNews = 'WebNews',
  Law = 'Law',
  Constitution = 'Constitution',
  JurisprudenceCS = 'JurisprudenceCS',
}

export interface FormData {
  [key: string]: string;
}

export interface FormField {
  name: string;
  label: string;
  placeholder: string;
  type?: 'text' | 'number' | 'textarea';
}

export interface CitationTypeConfig {
  label: string;
  fields: FormField[];
}

export interface FormattedPart {
  type: 'normal' | 'small-caps' | 'italic' | 'bold';
  content: string;
}
