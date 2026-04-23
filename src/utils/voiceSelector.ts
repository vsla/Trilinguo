export function getVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    speechSynthesis.addEventListener('voiceschanged', () => {
      resolve(speechSynthesis.getVoices());
    }, { once: true });
  });
}

export async function selectVoice(langCode: string): Promise<SpeechSynthesisVoice | null> {
  const voices = await getVoices();
  // prefer exact match
  const exact = voices.find(v => v.lang === langCode);
  if (exact) return exact;
  // fallback to prefix match (e.g. 'it' matches 'it-IT')
  const prefix = langCode.split('-')[0];
  return voices.find(v => v.lang.startsWith(prefix)) ?? null;
}
