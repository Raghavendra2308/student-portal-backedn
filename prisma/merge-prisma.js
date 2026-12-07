const fs = require('fs');
const path = require('path');

const baseConfig = `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
`;

const modelsDir = path.join(__dirname, 'models');
const outputSchema = path.join(__dirname, 'schema.prisma');

const files = fs.readdirSync(modelsDir).filter((file) => file.endsWith('.prisma'));

let mergedModels = '';
for (const file of files) {
  const content = fs.readFileSync(path.join(modelsDir, file), 'utf-8');
  mergedModels += `\n// --- From ${file} ---\n${content}\n`;
}

fs.writeFileSync(outputSchema, `${baseConfig}\n${mergedModels}`);
console.log('✅ Merged all models into prisma/schema.prisma');
