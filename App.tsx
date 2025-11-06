import React, { useState, useCallback } from 'react';
import { CITATION_TYPE_CONFIG, CATEGORIZED_CITATION_TYPES } from './constants';
import { CitationType } from './types';
import type { FormData, FormattedPart, FormField } from './types';

// Helper function to render formatted text parts
const FormattedCitation: React.FC<{ parts: FormattedPart[] }> = ({ parts }) => {
  return (
    <p className="text-left text-sm md:text-base">
      {parts.map((part, index) => {
        switch (part.type) {
          case 'small-caps':
            return <span key={index} style={{ fontVariant: 'small-caps' }}>{part.content}</span>;
          case 'italic':
            return <em key={index}>{part.content}</em>;
          default:
            return <span key={index}>{part.content}</span>;
        }
      })}
    </p>
  );
};

const typesWithAbbrPage = [
    CitationType.BookOneAuthor,
    CitationType.BookTwoThreeAuthors,
    CitationType.BookMoreThanThreeAuthors,
    CitationType.JournalArticle,
    CitationType.JurisprudenceCS
];

const App: React.FC = () => {
  const [selectedType, setSelectedType] = useState<CitationType>(CitationType.BookOneAuthor);
  const [formData, setFormData] = useState<FormData>({});
  const [fullOutput, setFullOutput] = useState<FormattedPart[] | null>(null);
  const [abbreviatedOutput, setAbbreviatedOutput] = useState<FormattedPart[] | null>(null);
  const [abbreviatedPage, setAbbreviatedPage] = useState('');


  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newType = e.target.value as CitationType;
    setSelectedType(newType);
    setFormData({});
    setFullOutput(null);
    setAbbreviatedOutput(null);
    setAbbreviatedPage('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const formatAuthors = (authorsData: string) => {
      const authors = authorsData.split(',').map(a => a.trim());
      const formattedAuthors: FormattedPart[] = [];
      authors.forEach((author, index) => {
          const nameParts = author.split(' ');
          const firstName = nameParts.pop() || '';
          const lastName = nameParts.join(' ');
          formattedAuthors.push({ type: 'small-caps', content: lastName.toUpperCase() });
          formattedAuthors.push({ type: 'normal', content: ` ${firstName}`});
          if (index < authors.length - 2) {
              formattedAuthors.push({ type: 'normal', content: ', ' });
          } else if (index === authors.length - 2) {
              formattedAuthors.push({ type: 'normal', content: ' y ' });
          }
      });
      return formattedAuthors;
  };

  const getAbbrAuthors = (authorsData: string) => {
      const authors = authorsData.split(',').map(a => a.trim());
      if (authors.length === 0) return '';
      const firstAuthorNameParts = authors[0].split(' ');
      firstAuthorNameParts.pop();
      const firstAuthorLastName = firstAuthorNameParts.join(' ');

      if (authors.length === 1) return firstAuthorLastName.toUpperCase();
      
      if (authors.length <= 3) {
          const lastNames = authors.map(a => {
            const nameParts = a.split(' ');
            nameParts.pop();
            return nameParts.join(' ');
          });
          const allButLast = lastNames.slice(0, -1);
          const last = lastNames.slice(-1)[0];
          return `${allButLast[0].toUpperCase()} y ${last}`;
      }
      return `${firstAuthorLastName.toUpperCase()} y otros`;
  };


  const generateFullCitation = useCallback((type: CitationType, data: FormData): FormattedPart[] | null => {
    const volumePart = data.volume ? `, Tomo ${data.volume}` : '';
    
    switch (type) {
      case CitationType.BookOneAuthor:
        return [
            { type: 'small-caps', content: data.lastName?.toUpperCase() || '' },
            { type: 'normal', content: `, ${data.firstName || ''} (${data.year || ''}): ` },
            { type: 'italic', content: data.title || '' },
            { type: 'normal', content: `${volumePart} (${data.city || ''}, ${data.publisher || ''}${data.edition ? `, ${data.edition} edición` : ''}).` },
        ];
      case CitationType.BookTwoThreeAuthors:
         const formattedAuthors = formatAuthors(data.authors || '');
        return [
            ...formattedAuthors,
            { type: 'normal', content: ` (${data.year || ''}): ` },
            { type: 'italic', content: data.title || '' },
            { type: 'normal', content: `${volumePart} (${data.city || ''}, ${data.publisher || ''}).` },
        ];
      case CitationType.BookMoreThanThreeAuthors:
        return [
            { type: 'small-caps', content: data.firstAuthorLastName?.toUpperCase() || '' },
            { type: 'normal', content: `, ${data.firstAuthorFirstName || ''} y otros (${data.year || ''}): ` },
            { type: 'italic', content: data.title || '' },
            { type: 'normal', content: `${volumePart} (${data.city || ''}, ${data.publisher || ''}).` },
        ];
      case CitationType.JournalArticle:
        return [
            { type: 'small-caps', content: data.lastName?.toUpperCase() || '' },
            { type: 'normal', content: `, ${data.firstName || ''} (${data.year || ''}): "${data.title || ''}", ` },
            { type: 'italic', content: data.journal || '' },
            { type: 'normal', content: `, vol. ${data.volume || ''}, N° ${data.number || ''}: pp. ${data.pages || ''}.` },
        ];
      case CitationType.WebNews:
         return [
            { type: 'small-caps', content: data.lastName?.toUpperCase() || '' },
            { type: 'normal', content: `, ${data.firstName || ''} (${data.year || ''}): "${data.title || ''}", ` },
            { type: 'italic', content: data.site || '' },
            { type: 'normal', content: `. Disponible en: ${data.url || ''}. Fecha de consulta: ${data.consultDate || ''}.` },
        ];
       case CitationType.Law:
         return [
            { type: 'small-caps', content: data.country?.toUpperCase() || '' },
            { type: 'normal', content: `, Ley N° ${data.lawNumber || ''}. ` },
            { type: 'italic', content: data.description || '' },
            { type: 'normal', content: ` (${data.publishDate || ''}).` },
        ];
      case CitationType.Constitution:
         return [
            { type: 'small-caps', content: data.country?.toUpperCase() || '' },
            { type: 'normal', content: `, ` },
            { type: 'italic', content: data.title || '' },
            { type: 'normal', content: ` (${data.publishDate || ''}).` },
        ];
      case CitationType.JurisprudenceCS:
        return [
            { type: 'normal', content: `${data.court || ''}, ${data.date || ''}, rol ${data.rol || ''}, ${data.procedure || ''}.` },
        ];
      default:
        return null;
    }
  }, []);

  const generateAbbreviatedCitation = useCallback((type: CitationType, data: FormData, pages: string): FormattedPart[] | null => {
    const pagePrefix = pages?.includes('-') ? 'pp.' : 'p.';
    const volumePart = data.volume ? ` Tomo ${data.volume},` : '';

    switch (type) {
      case CitationType.BookOneAuthor:
        return [
            { type: 'small-caps', content: data.lastName?.split(' ')[0].toUpperCase() || '' },
            { type: 'normal', content: ` (${data.year || ''})${volumePart} ${pagePrefix} ${pages}.` },
        ];
      case CitationType.BookTwoThreeAuthors:
         const abbrAuthors = getAbbrAuthors(data.authors || '');
         const parts: FormattedPart[] = [];
         if (abbrAuthors.includes('y otros')) {
            parts.push({ type: 'small-caps', content: abbrAuthors.split(' ')[0]});
            parts.push({ type: 'normal', content: ' y otros'});
         } else if (abbrAuthors.includes('y')) {
            const names = abbrAuthors.split(' y ');
            parts.push({ type: 'small-caps', content: names[0]});
            parts.push({ type: 'normal', content: ` y ${names[1]}`});
         } else {
            parts.push({ type: 'small-caps', content: abbrAuthors});
         }
        
        parts.push({ type: 'normal', content: ` (${data.year || ''})${volumePart} ${pagePrefix} ${pages}.` });
        return parts;

      case CitationType.BookMoreThanThreeAuthors:
        return [
            { type: 'small-caps', content: data.firstAuthorLastName?.split(' ')[0].toUpperCase() || '' },
            { type: 'normal', content: ` y otros (${data.year || ''})${volumePart} ${pagePrefix} ${pages}.` },
        ];
      case CitationType.JournalArticle:
        return [
            { type: 'small-caps', content: data.lastName?.split(' ')[0].toUpperCase() || '' },
            { type: 'normal', content: ` (${data.year || ''}) ${pagePrefix} ${pages}.` },
        ];
      case CitationType.WebNews:
         return [
            { type: 'small-caps', content: data.lastName?.toUpperCase() || '' },
            { type: 'normal', content: ` (${data.year || ''}).` },
        ];
       case CitationType.Law:
         return [
            { type: 'small-caps', content: data.country?.toUpperCase() || '' },
            { type: 'normal', content: `, Ley N° ${data.lawNumber || ''}.` },
        ];
      case CitationType.Constitution:
         return [
            { type: 'small-caps', content: data.country?.toUpperCase() || '' },
            { type: 'normal', content: `, ` },
            { type: 'italic', content: 'Constitución Política' },
            { type: 'normal', content: '.' }
        ];
      case CitationType.JurisprudenceCS:
        const caseNamePart = data.caseName ? `, ${data.caseName.toUpperCase()}` : '';
        if(caseNamePart) {
            const pagePart = pages ? `, ${pages}` : '';
            return [{ type: 'normal', content: `${data.court || ''}${caseNamePart}${pagePart}.` }];
        }
        return [{ type: 'normal', content: `${data.court || ''}, ${data.date || ''}.` }];
      default:
        return null;
    }
  }, []);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAbbreviatedOutput(null);
    setAbbreviatedPage('');
    const result = generateFullCitation(selectedType, formData);
    setFullOutput(result);
  };
  
  const handleGenerateAbbreviated = () => {
    let pageInput = abbreviatedPage;
    if (typesWithAbbrPage.includes(selectedType)) {
      if(selectedType === CitationType.JurisprudenceCS && formData.caseName) {
         // for Jurisprudence with case name, page is optional
      } else if (selectedType === CitationType.JurisprudenceCS && !formData.caseName) {
        // No page needed if no case name
      }
      else if (!pageInput) {
        alert('Por favor, ingrese la página o páginas.');
        return;
      }
    }
    const result = generateAbbreviatedCitation(selectedType, formData, pageInput);
    setAbbreviatedOutput(result);
  };


  const currentFields: FormField[] = CITATION_TYPE_CONFIG[selectedType].fields;

  return (
    <div className="font-sans bg-slate-100 text-slate-800 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="bg-blue-600 text-white p-4 sm:p-6 rounded-t-xl shadow-2xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center tracking-wider">Generador de Citas RChD</h1>
        </header>
        <main className="bg-white p-6 sm:p-8 rounded-b-xl shadow-2xl">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="citationType" className="block text-lg font-semibold mb-2 text-slate-700">
                Tipo de Cita
              </label>
              <select
                id="citationType"
                value={selectedType}
                onChange={handleTypeChange}
                className="block w-full p-3 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
              >
                {CATEGORIZED_CITATION_TYPES.map(category => (
                  <optgroup label={category.label} key={category.label}>
                    {category.options.map(option => (
                       <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {currentFields.map(field => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-sm font-medium text-slate-600">
                    {field.label}
                  </label>
                  <input
                    type={field.type || 'text'}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    className="mt-1 block w-full p-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-transform transform hover:scale-105">
                Generar Cita
              </button>
            </div>
          </form>

          {fullOutput && (
            <div className="mt-10 pt-6 border-t border-slate-200">
              <h2 className="text-xl font-semibold mb-4 text-center text-slate-700">Resultados</h2>
              <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h3 className="font-bold mb-2 text-slate-600">Bibliografía Citada</h3>
                  <FormattedCitation parts={fullOutput} />
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h3 className="font-bold text-slate-600">Referencia Abreviada (Nota al pie)</h3>
                    <div className="flex items-stretch gap-2">
                       {typesWithAbbrPage.includes(selectedType) && (
                        <input
                          type="text"
                          value={abbreviatedPage}
                          onChange={(e) => setAbbreviatedPage(e.target.value)}
                          placeholder="Página(s), ej: 52-54"
                          className="block w-full sm:w-auto p-2 bg-white border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                          aria-label="Páginas para cita abreviada"
                        />
                       )}
                      <button onClick={handleGenerateAbbreviated} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md transition text-sm">
                        Generar
                      </button>
                    </div>
                  </div>
                  {abbreviatedOutput && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <FormattedCitation parts={abbreviatedOutput} />
                    </div>
                  )}
                </div>
              </div>
               <div className="mt-6 text-xs text-amber-700 bg-amber-100 p-3 rounded-lg border border-amber-200">
                  <strong>Recordatorio:</strong> El formato 'versalitas' (mayúsculas pequeñas) no se copia directamente. Por favor, aplíquelo manualmente en su editor de texto.
                </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
