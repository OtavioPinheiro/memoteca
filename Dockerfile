# Use a imagem oficial do Node como base
FROM node:16.14.2 AS angular

# Define o diretório de trabalho dentro do contêiner
WORKDIR /memoteca
VOLUME /memoteca

RUN npm install -g @angular/cli@14.0.0

# Execute com
# docker run --mount type=bind,source=./,target=/memoteca -p 4200:4200 -p 3000:3000 -it memoteca-img bash

# Iniciar server do Angular
# ng server --host 0.0.0.0

# Instalar json-server
# npm i json-server@0.17.4
