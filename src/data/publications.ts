export type Publication = {
  title: string;
  kind: 'Artigo' | 'Resumo expandido' | 'Trabalho acadêmico';
  year: number;
  summary: string;
  venue?: string;
  url?: string;
};

export const publications: Publication[] = [];
