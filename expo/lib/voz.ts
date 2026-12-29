import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";

// A leitura em voz alta depende de uma parte nativa: sem ela, o botão avisa em vez de fechar o aplicativo.
const disponivel = Platform.OS === "web" || !!requireOptionalNativeModule("ExpoSpeech");
const Speech = disponivel ? (require("expo-speech") as typeof import("expo-speech")) : null;

export const vozDisponivel = disponivel;

export function falar(textoParaLer: string, aoTerminar: () => void): boolean {
  if (!Speech) return false;
  try {
    Speech.stop().catch(() => {});
    Speech.speak(textoParaLer, {
      language: "pt-BR",
      rate: 1.02,
      onDone: aoTerminar,
      onStopped: aoTerminar,
      onError: aoTerminar,
    });
    return true;
  } catch {
    return false;
  }
}

export function pararVoz() {
  Speech?.stop().catch(() => {});
}
