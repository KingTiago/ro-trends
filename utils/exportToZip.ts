import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export const exportToZip = async (code: any) => {
  // Se ainda não houver código gerado, avisa o usuário
  if (!code || !code.html) {
    alert("Por favor, gere um site antes de tentar baixar!");
    return;
  }

  const zip = new JSZip();

  // Criamos o conteúdo do arquivo index.html
  const fullHtml = `
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Site AI</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>${code.css}</style>
</head>
<body>
    ${code.html}
    <script>${code.js}</script>
</body>
</html>`;

  // Adicionamos o arquivo ao ZIP
  zip.file("index.html", fullHtml);

  // Geramos e disparamos o download
  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, "meu-site-ai.zip");
}