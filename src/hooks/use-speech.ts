import { useCallback, useEffect, useRef, useState } from "react";

/** Voz em português, de preferência do Brasil e instalada no aparelho. */
function pickVoice() {
  const score = (v: SpeechSynthesisVoice) => (/^pt[-_]br/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
  return speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0];
}

/** Leitura em voz alta, frase por frase. `line` é a frase sendo lida, ou -1. */
export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [line, setLine] = useState(-1);
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current++;
    speechSynthesis.cancel();
    setLine(-1);
  }, []);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setSupported(true);
    speechSynthesis.getVoices(); // Alguns navegadores só carregam as vozes depois da primeira chamada.
    return () => {
      run.current++;
      speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback((lines: string[]) => {
    stop();
    const id = run.current;
    const voice = pickVoice();
    setLine(0);
    lines.forEach((text, i) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.9;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => { if (run.current === id) setLine(i); };
      const finish = () => { if (run.current === id && i === lines.length - 1) setLine(-1); };
      utterance.onend = finish;
      utterance.onerror = finish;
      speechSynthesis.speak(utterance);
    });
  }, [stop]);

  return { supported, line, speak, stop };
}
