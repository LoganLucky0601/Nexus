# Nexus Academy 2.0

Conhecimento que transforma.

Plataforma educacional autoral com 14 módulos e 40 aulas nas trilhas Python II e JavaScript I.

## Executar localmente

Na raiz do repositório, execute:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000/nexus-academy/` no navegador. É necessário servir por HTTP para que os Web Workers funcionem corretamente.

## Arquitetura atual

- HTML, CSS e JavaScript sem processo de build.
- Laboratório JavaScript com Web Worker; Python com Pyodide carregado via CDN.
- Progresso independente por curso, armazenado no navegador.
- Conteúdo original de caráter educacional.

## GitHub Pages

Em Settings > Pages, selecione Deploy from a branch, branch `main` e diretório `/ (root)`. A raiz do site apresenta o ecossistema Nexus; a Academy está em `/nexus-academy/`.

A versão atual não oferece contas individuais, banco de dados centralizado ou monetização. Certificados são demonstrativos.
