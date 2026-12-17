import { useCallback, useEffect, useRef, useState } from "react";

interface SpeechResult {
  transcript: string;
}

interface SpeechEvent {
  results: ArrayLike<ArrayLike<SpeechResult>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((event: SpeechEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

export interface SpeechSearchState {
  supported: boolean;
  listening: boolean;
  error: string | null;
  start: () => void;
  stop: () => void;
}

export function useSpeechSearch(
  language: string,
  onTranscript: (transcript: string) => void,
): SpeechSearchState {
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const speechWindow = window as SpeechWindow;
  const SpeechRecognition =
    speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const start = useCallback(() => {
    setError(null);
    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser. Type your search instead.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript?.trim();
        if (transcript) onTranscript(transcript);
      };
      recognition.onerror = (event) => {
        setError(`Voice input could not start (${event.error}). You can type your search.`);
        setListening(false);
      };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
    } catch {
      setError("Voice input could not start. Check microphone permission or type your search.");
      setListening(false);
    }
  }, [SpeechRecognition, language, onTranscript]);

  useEffect(
    () => () => {
      recognitionRef.current?.stop();
    },
    [],
  );

  return {
    supported: Boolean(SpeechRecognition),
    listening,
    error,
    start,
    stop,
  };
}
