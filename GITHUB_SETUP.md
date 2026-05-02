# 🚀 Guia: Hospedando seu site no GitHub Pages

## Passo 1: Preparar o Git localmente

Abra PowerShell na pasta do projeto e execute:

```powershell
cd "c:\Users\migue\OneDrive\Documents\carta"
git init
git config user.name "Seu Nome"
git config user.email "seu.email@gmail.com"
git add .
git commit -m "Initial commit: romantic letter site"
```

## Passo 2: Criar repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `carta` (ou outro nome desejado)
3. Descrição: "A romantic interactive letter site"
4. Escolha **Public** (necessário para GitHub Pages grátis)
5. **Não** inicialize com README (já temos um)
6. Clique em "Create repository"

## Passo 3: Conectar e fazer push

Copie o comando que aparece depois de criar o repo (será algo como):

```powershell
git remote add origin https://github.com/SEU_USERNAME/carta.git
git branch -M main
git push -u origin main
```

## Passo 4: Ativar GitHub Pages

1. No GitHub, vá para Settings do repositório
2. Na esquerda, clique em "Pages"
3. Em "Build and deployment":
   - Source: selecione "Deploy from a branch"
   - Branch: selecione "main"
   - Pasta: selecione "/ (root)"
4. Clique em "Save"

## Passo 5: Acessar seu site

Aguarde alguns segundos (pode levar até 5 minutos).

Seu site estará disponível em:
```
https://SEU_USERNAME.github.io/carta
```

## ✅ Pronto!

Seu site está online e hospedado gratuitamente no GitHub Pages!

### Dicas:
- Para fazer atualizações, edite os arquivos localmente, faça commit e push:
  ```powershell
  git add .
  git commit -m "Descrição da mudança"
  git push
  ```
- Mudanças aparecem em poucos segundos no site

---

**Precisa de ajuda?** Consulte: https://pages.github.com/
