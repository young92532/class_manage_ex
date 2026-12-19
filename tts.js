// Web Speech API 기반 원어민 발음 재생기 (초기 지연 < 300ms 목표)

window.WQ = window.WQ || {};
window.WQ.speakWord = function speakWord(text, rate = 0.92) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) => v.lang.startsWith('en-US') && (v.name.includes('Google') || v.name.includes('Natural') || v.default)
    ) || voices.find((v) => v.lang.startsWith('en'));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  } catch {
    // 음성 합성이 지원되지 않거나 차단된 환경에서는 조용히 무시
  }
}
