import { CpfFormatPipe } from './cpf-format.pipe';

describe('CpfFormatPipe', () => {
  let pipe: CpfFormatPipe;

  beforeEach(() => {
    pipe = new CpfFormatPipe();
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

    it('deve formatar CPF no formato XXX.XXX.XXX-XX', () => {
      expect(pipe.transform('12345678901')).toBe('123.456.789-01');
    });

    it('deve formatar CPF com zeros à esquerda', () => {
      expect(pipe.transform('01234567890')).toBe('012.345.678-90');
    });

    it('deve retornar valor original se já estiver formatado', () => {
      expect(pipe.transform('123.456.789-01')).toBe('123.456.789-01');
    });

    it('deve remover caracteres não numéricos antes de formatar', () => {
      expect(pipe.transform('123.456.789-01')).toBe('123.456.789-01');
    });

    it('deve formatar CPF mesmo com espaços ou outros caracteres', () => {
      expect(pipe.transform('123 456 789 01')).toBe('123.456.789-01');
    });

    it('deve retornar valor original se não tiver 11 dígitos e não estiver formatado', () => {
      expect(pipe.transform('123456789')).toBe('123456789');
    });

    it('deve formatar corretamente diferentes CPFs', () => {
      expect(pipe.transform('00000000191')).toBe('000.000.001-91');
      expect(pipe.transform('11111111111')).toBe('111.111.111-11');
      expect(pipe.transform('99999999999')).toBe('999.999.999-99');
    });

    it('deve lidar com strings que contêm apenas números', () => {
      expect(pipe.transform('12345678901')).toBe('123.456.789-01');
    });

    it('deve manter formato se já estiver correto', () => {
      const formatted = '123.456.789-01';
      expect(pipe.transform(formatted)).toBe(formatted);
    });

    it('deve formatar CPF mesmo com caracteres especiais misturados', () => {
      expect(pipe.transform('123-456-789-01')).toBe('123.456.789-01');
    });
  });
});
