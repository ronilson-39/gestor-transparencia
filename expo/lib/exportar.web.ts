/** No navegador, o arquivo é baixado direto. */
export async function exportarArquivo(nome: string, conteudo: string, tipo: string, _titulo: string): Promise<void> {
  const blob = new Blob([conteudo], { type: `${tipo};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
