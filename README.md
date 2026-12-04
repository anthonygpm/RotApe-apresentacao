# RotApé: apresentação final

Apresentação da **Equipe Apé** no programa Discovery (UFAL / Edge Academy). Ela é feita em HTML, CSS e JavaScript puro, então não precisa instalar nada nem estar com internet.

## Como abrir

1. Baixe o repositório: no GitHub, clique em **Code** e depois em **Download ZIP**, e extraia o arquivo. Se preferir, use `git clone`.
2. Dê **duplo clique em `index.html`**. Use o Chrome ou o Edge.
3. Aperte **F** para entrar em tela cheia.

Todos os arquivos usados ficam na pasta `assets/`: fontes, logos e fotos.

## Teclas

| Tecla | O que faz |
|---|---|
| → ou espaço ou Page Down ou Enter | Próximo slide |
| ← ou Page Up ou Backspace | Slide anterior |
| Home | Volta à capa |
| End | Vai ao slide "Obrigado" |
| F | Entra ou sai da tela cheia |
| N | Abre a janela do apresentador |
| T | Pausa ou retoma o cronômetro |

Com o mouse, clique em qualquer lugar do slide para avançar; o botão direito (ou Shift + clique) volta. No celular ou tablet, arraste para o lado para trocar de slide.

Também dá para abrir direto num slide pelo endereço. `index.html#12` abre o slide 12, e `index.html#A1` a `#A16` abrem os slides de apoio (A3 a A7: benchmark; A8 a A11: escala, modelo de negócio e custos; A12 a A16: telas do protótipo).

## Modo apresentador (tecla N)

Aperte **N** para abrir uma segunda janela com:
- a fala do slide atual, com as palavras-chave em amarelo;
- uma prévia do próximo slide;
- o nome de quem fala e o cronômetro de cada integrante.

O cronômetro começa na primeira troca de slide. Ele fica **amarelo** 15 segundos antes do limite de cada pessoa e **vermelho** quando o limite passa.

**Se a janela não abrir**, o navegador bloqueou o pop-up. Clique no ícone de pop-up bloqueado na barra de endereço, escolha **Sempre permitir** e aperte **N** de novo.

**Como usar com projetor:** deixe a apresentação em tela cheia na tela do projetor e a janela do apresentador no notebook.

## Tempo por integrante

| Integrante | Parte | Limite |
|---|---|---|
| Felipe | Abertura e problema | 1:45 |
| Fernando | Validação, dor e persona | 1:45 |
| Anthony | Solução e protótipo | 2:00 |
| Pedro | Diferenciais | 1:00 |
| Arthur | Modelo de negócio | 1:15 |
| Anna | Cidade inteligente, ODS 15 e fechamento | 1:15 |

O limite total é 10 minutos. Os slides de apoio, de A1 a A16, vêm depois do "Obrigado" e são só para as perguntas. Eles ficam fora do tempo.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Os slides, com as falas de cada um nas notas do apresentador |
| `styles.css` | Visual da apresentação |
| `script.js` | Navegação, cronômetro e modo apresentador |
| `roteiro.md` | Roteiro completo de fala, dicas de palco e perguntas prováveis |
| `fontes.md` | Fontes de todos os dados citados |
| `assets/` | Fontes, logos e fotos |

Os campos marcados em amarelo com borda tracejada nos slides ainda precisam ser preenchidos.

## Como enviar alterações (git)

**Primeira vez nesta máquina:** baixe o repositório e entre na pasta.

```powershell
git clone https://github.com/anthonygpm/RotApe-apresentacao.git
```
```powershell
cd RotApe-apresentacao
```

**Antes de começar a editar**, puxe o que os colegas já enviaram:

```powershell
git pull
```

**Depois de editar**, envie em três passos:

```powershell
git add .
```
```powershell
git commit -m "Descreva o que mudou"
```
```powershell
git push
```

O que cada comando faz:
- `git pull` baixa as alterações dos colegas.
- `git add .` marca todos os arquivos alterados para o próximo commit.
- `git commit -m "..."` salva um ponto na história, com uma mensagem curta.
- `git push` envia esse ponto para o GitHub.

**Se o `git push` for recusado** porque alguém enviou antes, rode `git pull` e depois `git push` de novo. Se o mesmo trecho foi editado pelas duas pessoas, o git avisa que há um conflito. Abra o arquivo, escolha qual versão fica, apague as marcas `<<<<<<<`, `=======` e `>>>>>>>`, e repita `git add .`, `git commit` e `git push`.
