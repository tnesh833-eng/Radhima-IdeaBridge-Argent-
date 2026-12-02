import { useEffect, useRef, useState } from 'react';
import { Check, Mic, Pause, Play, X } from 'lucide-react';
import { RadhimaOwlSvg } from './RadhimaMascot';

interface VoiceModeModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitTranscript: (text: string) => void;
}

const SAMPLE_VOICE_PROMPTS = [
  'Suggest a unique project idea in the Environment domain.',
  'Find an SIH problem statement in HealthTech and suggest a stack.',
  'What hackathons are coming up soon?',
];

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceModeModal({ open, onClose, onSubmitTranscript }: VoiceModeModalProps) {
  const [isListening, setIsListening] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [micSupported, setMicSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (!open) {
      recognitionRef.current?.stop();
      recognitionRef.current = null;
      return;
    }

    setTranscript('');
    setIsListening(true);

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setMicSupported(false);
      return;
    }

    try {
      const rec = new RecognitionCtor();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';
      rec.onresult = (event) => {
        let fullText = '';
        for (let i = 0; i < event.results.length; i++) {
          fullText += event.results[i][0].transcript + ' ';
        }
        setTranscript(fullText.trim());
      };
      rec.onerror = () => {
        setMicSupported(false);
        setIsListening(false);
      };
      rec.start();
      recognitionRef.current = rec;
      setMicSupported(true);
    } catch {
      setMicSupported(false);
      setIsListening(false);
    }

    return () => {
      recognitionRef.current?.stop();
    };
  }, [open]);

  if (!open) return null;

  const togglePause = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
      }
    }
  };

  const handleConfirm = () => {
    const clean = transcript.trim();
    if (!clean) return;
    recognitionRef.current?.stop();
    onSubmitTranscript(clean);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gradient-to-b from-blue-50 via-white to-blue-50 flex flex-col justify-between p-5 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Radhima Voice Mode"
    >
      {/* Header */}
      <div className="max-w-lg w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          aria-label="Exit voice mode"
          className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-blue-100/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <RadhimaOwlSvg className="w-8 h-8" />
          <span className="font-display text-base font-bold text-slate-900">Radhima</span>
        </div>

        <div className="w-11" />
      </div>

      {/* Center Listening Ripples & Transcript */}
      <div className="max-w-lg w-full mx-auto flex flex-col items-center text-center gap-6 my-auto py-4">
        <div className="relative flex items-center justify-center">
          <span
            className={`absolute w-44 h-44 rounded-full bg-blue-200/40 transition-transform duration-500 ${
              isListening ? 'scale-100' : 'scale-90 opacity-40'
            }`}
          />
          <span
            className={`absolute w-32 h-32 rounded-full bg-blue-300/45 transition-transform duration-300 ${
              isListening ? 'scale-100' : 'scale-95 opacity-50'
            }`}
          />
          <button
            type="button"
            onClick={togglePause}
            aria-label={isListening ? 'Pause microphone' : 'Resume microphone'}
            className="relative w-22 h-22 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-xl shadow-blue-600/30 flex items-center justify-center active:scale-95 transition-transform"
          >
            <Mic className="w-9 h-9" />
          </button>
        </div>

        {/* Audio Waveform Bars */}
        <div className="flex items-center justify-center gap-1.5 h-8" aria-hidden="true">
          {[14, 24, 32, 18, 28, 20, 30, 16, 22].map((height, idx) => (
            <span
              key={idx}
              style={{ height: isListening ? `${height}px` : '6px' }}
              className="w-1.5 rounded-full bg-blue-500 transition-all duration-200"
            />
          ))}
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {isListening ? 'Listening...' : 'Ready to send'}
          </h2>
          <p className="text-sm text-slate-600">
            Ask me anything about projects, SIH, events or colleges.
          </p>
        </div>

        <div className="w-full space-y-3">
          <textarea
            rows={2}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder={
              micSupported
                ? 'Speak now or type/edit your question here...'
                : 'Type your voice query or tap a prompt below...'
            }
            className="w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none text-center resize-none"
          />

          {!transcript && (
            <div className="flex flex-col gap-2">
              {SAMPLE_VOICE_PROMPTS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setTranscript(sample)}
                  className="min-h-[40px] px-3 py-2 rounded-xl border border-blue-100 bg-white/80 text-xs text-slate-700 hover:border-blue-400 hover:bg-white transition-colors"
                >
                  “{sample}”
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Owl + 3 Action Controls */}
      <div className="max-w-lg w-full mx-auto flex flex-col items-center gap-4">
        <RadhimaOwlSvg className="w-24 h-24" winking />

        <div className="w-full flex items-center justify-center gap-6 py-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cancel voice query"
            className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-50 shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={togglePause}
            aria-label={isListening ? 'Pause' : 'Listen'}
            className="w-15 h-15 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 shadow-lg shadow-blue-600/25 active:scale-95 transition-transform"
          >
            {isListening ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!transcript.trim()}
            aria-label="Send voice query"
            className="w-12 h-12 rounded-full bg-white border border-slate-200 text-blue-600 flex items-center justify-center hover:bg-blue-50 disabled:opacity-40 shadow-xs"
          >
            <Check className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
