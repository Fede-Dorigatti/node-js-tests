# Dockerfile
# Usa Node.js LTS
FROM node:20

# Diretório de trabalho
WORKDIR /usr/src/app

# Copia package.json e pnpm-lock.yaml
COPY package.json pnpm-lock.yaml* ./

# Instala pnpm globalmente
RUN npm install -g pnpm

# Instala dependências
RUN pnpm install

# Copia todo o código
COPY . .

# Expõe a porta que o app usa
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["pnpm", "dev"]
