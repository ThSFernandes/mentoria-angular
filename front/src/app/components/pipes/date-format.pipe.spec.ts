import { DateFormatPipe } from './date-format.pipe';

describe('DateFormatPipe', () => {
  let pipe: DateFormatPipe;

  beforeEach(() => {
    pipe = new DateFormatPipe();
  });

  it('deve criar a pipe', () => {
    expect(pipe).toBeTruthy();
  });

  describe('transform', () => {
    it('deve retornar "Não informado" quando o valor for null', () => {
      expect(pipe.transform(null)).toBe('Não informado');
    });

    it('deve retornar "Não informado" quando o valor for undefined', () => {
      expect(pipe.transform(undefined)).toBe('Não informado');
    });

    it('deve retornar "Não informado" quando o valor for string vazia', () => {
      expect(pipe.transform('')).toBe('Não informado');
    });

    it('deve formatar data no formato DDMMYYYY para DD/MM/YYYY', () => {
      expect(pipe.transform('15031990')).toBe('15/03/1990');
    });

    it('deve formatar data com zeros à esquerda', () => {
      expect(pipe.transform('01012000')).toBe('01/01/2000');
    });

    it('deve retornar valor original se já estiver formatado com barras', () => {
      expect(pipe.transform('15/03/1990')).toBe('15/03/1990');
    });

    it('deve converter formato YYYY-MM-DD para DD/MM/YYYY', () => {
      expect(pipe.transform('1990-03-15')).toBe('15/03/1990');
    });

    it('deve converter formato YYYY-MM-DD com zeros à esquerda', () => {
      expect(pipe.transform('2000-01-01')).toBe('01/01/2000');
    });

    it('deve retornar valor original se não tiver 8 dígitos e não estiver em formato conhecido', () => {
      expect(pipe.transform('1503199')).toBe('1503199');
    });

    it('deve formatar corretamente datas com diferentes anos', () => {
      expect(pipe.transform('25121985')).toBe('25/12/1985');
      expect(pipe.transform('01012001')).toBe('01/01/2001');
      expect(pipe.transform('31122023')).toBe('31/12/2023');
    });

    it('deve lidar com strings que contêm apenas números', () => {
      expect(pipe.transform('15031990')).toBe('15/03/1990');
    });

    it('deve manter formato se já estiver correto', () => {
      const formatted = '15/03/1990';
      expect(pipe.transform(formatted)).toBe(formatted);
    });
  });
});
