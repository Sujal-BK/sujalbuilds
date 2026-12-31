"use client";

import { Mic, Send, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Headline } from "./sections/headline";
import { Magnetic } from "./sections/magnetic";
import { matchVoiceAnswer, voiceAnswers } from "./voice-answers";
import { Waveform, type VoiceMode } from "./waveform";
import "./voice.css";

type AnswerKey = keyof typeof voiceAnswers;

type Recognition = {
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const SECONDS_PER_MINUTE = 60;

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
  const remainder = Math.floor(seconds % SECONDS_PER_MINUTE);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

const prompts = ["What did Sujal build on uRecruits?", "How does SketchApaw work?", "What is Sujal’s tech stack?"];
const welcome = "Ask about Sujal’s projects, experience, or toolkit. You can also play the guided tour.";
export function VoiceDemo() {
  const [question, setQuestion] = useState("");
  const [exchange, setExchange] = useState<{ question: string; key: AnswerKey | null }>({ question: "", key: null });
  const [mode, setMode] = useState<VoiceMode>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [notice, setNotice] = useState("");
  const recognition = useRef<Recognition | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const playbackRequest = useRef(0);

  useEffect(() => {
    const player = audio.current;
    return () => {
      const activeRecognition = recognition.current;
      recognition.current = null;
      activeRecognition?.abort();
      player?.pause();
    };
  }, []);

  function stop() {
    const activeRecognition = recognition.current;
    recognition.current = null;
    activeRecognition?.abort();
    playbackRequest.current += 1;
    audio.current?.pause();
    setMode("idle");
  }

  async function speak(key: AnswerKey) {
    stop();
    const player = audio.current;
    if (!player) return;

    setElapsed(0);
    setDuration(0);
    setNotice("");
    const request = playbackRequest.current;
    const source = `/voice-${key}.mp3`;
    if (player.getAttribute("src") !== source) player.src = source;
    player.currentTime = 0;
    try {
      await player.play();
    } catch (error) {
      if (request !== playbackRequest.current || (error instanceof DOMException && error.name === "AbortError")) return;
      setNotice("Audio playback is unavailable. You can read the answer below.");
    }
  }

  function ask(input: string, readAloud = false) {
    const text = input.trim();
    if (!text) return;
    stop();
    const key = matchVoiceAnswer(text);
    setExchange({ question: text, key });
    setQuestion("");
    setNotice("");
    if (readAloud) void speak(key);
  }

  function listen() {
    stop();
    setNotice("");
    const speechWindow = window as SpeechWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setNotice("Voice input is unavailable in this browser. Type a question or choose a prompt.");
      return;
    }

    const session = new SpeechRecognition();
    recognition.current = session;
    session.lang = "en-IN";
    session.onresult = (event) => {
      if (recognition.current !== session) return;
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) ask(transcript, true);
    };
    session.onerror = ({ error }) => {
      if (recognition.current !== session) return;
      setNotice(error === "not-allowed" ? "Microphone access was denied. You can still type a question." : "Voice input couldn’t connect. Try again or type a question.");
    };
    session.onend = () => {
      if (recognition.current !== session) return;
      recognition.current = null;
      setMode("idle");
    };

    try {
      session.start();
      setMode("listening");
    } catch {
      recognition.current = null;
      setNotice("The microphone couldn’t start. You can still type a question.");
    }
  }

  function playTour() {
    setExchange({ question: "Guided portfolio tour", key: "tour" });
    setNotice("");
    void speak("tour");
  }

  const touring = mode === "speaking" && exchange.key === "tour";

  return (
    <section id="voice" className="voice-section" aria-labelledby="voice-heading">
      <audio
        ref={audio}
        preload="none"
        onTimeUpdate={({ currentTarget }) => setElapsed(currentTarget.currentTime)}
        onPlaying={({ currentTarget }) => {
          setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
          setMode("speaking");
        }}
        onPause={() => setMode((previous) => previous === "speaking" ? "idle" : previous)}
        onEnded={() => setMode("idle")}
      />
      <div className="shell">
        <Headline id="voice-heading" text="Talk to my portfolio" />
      </div>
      <div className="voice-band">
        <Waveform audio={audio} mode={mode} progress={mode === "speaking" && duration > 0 ? elapsed / duration : 0} />
        <Magnetic className="voice-play">
          <button type="button" className="disc disc-accent" onClick={touring ? stop : playTour}>
            <span>{touring ? <><Square size={18} fill="currentColor" /> Stop the tour</> : <><Volume2 size={24} /> Play guided tour</>}</span>
          </button>
        </Magnetic>
      </div>
      <div className="shell voice-layout">
        <div className="voice-intro" data-reveal="rise">
          <p>Take a guided tour or ask about my work. The demo answers from my portfolio.</p>
          <small>Voice input uses your browser’s speech service.</small>
        </div>
        <div className="voice-console" data-reveal="rise">
          <div className="voice-console-bar">
            <strong>Voice demo</strong>
            <span className="voice-status" role="status">{mode === "idle" ? "Ready" : mode === "listening" ? "Listening" : "Speaking"}</span>
          </div>
          <div className="voice-transcript" aria-live="polite">
            {exchange.question && <p className="voice-question">{exchange.question}</p>}
            <p>{exchange.key ? voiceAnswers[exchange.key] : welcome}</p>
          </div>
          {exchange.key && (
            <div className="voice-playback">
              <button type="button" onClick={() => {
                if (mode === "speaking") stop();
                else if (exchange.key) void speak(exchange.key);
              }}>
                {mode === "speaking"
                  ? <><Square size={12} fill="currentColor" /> Stop playback</>
                  : <><Volume2 size={16} /> Read answer aloud</>}
              </button>
              {mode === "speaking" && duration > 0 && (
                <>
                  <progress aria-label="Playback progress" value={elapsed} max={duration} />
                  <span>{formatTime(elapsed)} / {formatTime(duration)}</span>
                </>
              )}
            </div>
          )}
          <div className="voice-prompts" aria-label="Suggested questions">
            {prompts.map((prompt, index) => <button type="button" key={prompt} onClick={() => ask(prompt)}>{["uRecruits", "SketchApaw", "Tech stack"][index]}</button>)}
          </div>
          <form className="voice-form" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
            <input aria-label="Ask about Sujal’s work" placeholder="Ask about my work…" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={250} />
            <button aria-label={mode === "listening" ? "Stop listening" : "Use microphone"} type="button" onClick={mode === "listening" ? stop : listen}>
              {mode === "listening" ? <Square size={15} fill="currentColor" /> : <Mic size={19} />}
            </button>
            <button aria-label="Send question" type="submit" disabled={!question.trim()}><Send size={17} /></button>
          </form>
          {notice && <p className="voice-feedback" role="status">{notice}</p>}
        </div>
      </div>
    </section>
  );
}
