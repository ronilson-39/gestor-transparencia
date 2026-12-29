import { requireOptionalNativeModule } from "expo";
import { File, Paths } from "expo-file-system";

const compartilhar = requireOptionalNativeModule("ExpoSharing")
  ? (require("expo-sharing") as typeof import("expo-sharing"))
  : null;

/** Grava o arquivo no aparelho e abre o compartilhamento do sistema. */
export async function exportarArquivo(nome: string, conteudo: string, tipo: string, titulo: string): Promise<void> {
  if (!compartilhar) throw new Error("compartilhamento indisponível");
  const arquivo = new File(Paths.cache, nome);
  if (arquivo.exists) arquivo.delete();
  arquivo.create();
  arquivo.write(conteudo);
  await compartilhar.shareAsync(arquivo.uri, { dialogTitle: titulo, mimeType: tipo });
}
