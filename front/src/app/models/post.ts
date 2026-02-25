export interface Post {
  id: string;
  titulo: string;
  imagem: string;
  descricao?: string;
  tipo?: 'piloto' | 'equipe'; // Tipo: piloto ou equipe
  produtor?: string; // Fabricante da equipe ou Equipe do piloto
  genero?: string; // Nacionalidade
  ano?: number; // Ano de fundação (equipe) ou Ano de nascimento (piloto)
  duracao?: string; // Vitórias na história
  nota?: number; // Avaliação de 1 a 5
}
