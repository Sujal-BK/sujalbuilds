"use client";

import { AudioLines, Mic, Send, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { matchVoiceAnswer, voiceAnswers } from "./voice-answers";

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

const prompts = ["What did Sujal build on uRecruits?", "How does SketchApaw work?", "What is Sujal’s tech stack?"];
const welcome = "Ask about Sujal’s projects, experience, or toolkit. You can also play the guided tour.";
export function VoiceDemo() {
  const [question, setQuestion] = useState("");
  const [exchange, setExchange] = useState<{ question: string; key: AnswerKey | null }>({ question: "", key: null });
  const [mode, setMode] = useState<"idle" | "listening" | "speaking">("idle");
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

  return (
    <section id="voice" className="voice-section" aria-labelledby="voice-heading">
      <audio
        ref={audio}
        preload="none"
        onPlaying={() => setMode("speaking")}
        onPause={() => setMode((previous) => previous === "speaking" ? "idle" : previous)}
        onEnded={() => setMode("idle")}
      />
      <div className="shell section-content voice-layout">
        <div className="voice-intro">
          <p className="eyebrow"><AudioLines size={17} /> INTERACTIVE DEMO</p>
          <h2 id="voice-heading">Talk to my portfolio<span className="period">.</span></h2>
          <p>Take a guided tour or ask about my work. The demo answers from my portfolio.</p>
          <button type="button" className="button primary" onClick={playTour}><Volume2 size={17} /> Play guided tour</button>
          <small>Voice input uses your browser’s speech service.</small>
        </div>
        <div className="voice-console" data-mode={mode}>
          <div className="voice-console-bar">
            <span className="voice-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <strong>Portfolio voice demo</strong>
            <span className="voice-status" role="status">{mode === "idle" ? "Ready" : mode === "listening" ? "Listening" : "Speaking"}</span>
          </div>
          <div className="voice-transcript" aria-live="polite">
            {exchange.question && <p className="voice-question">{exchange.question}</p>}
            <p>{exchange.key ? voiceAnswers[exchange.key] : welcome}</p>
          </div>
          <div className="voice-prompts" aria-label="Suggested questions">
            {prompts.map((prompt, index) => <button type="button" key={prompt} onClick={() => ask(prompt)}>{["uRecruits", "SketchApaw", "Tech stack"][index]}</button>)}
          </div>
          <form className="voice-form" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
            <input aria-label="Ask about Sujal’s work" placeholder="Ask about my work…" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={250} />
            <button aria-label="Send question" type="submit" title="Send question" disabled={!question.trim()}><Send size={17} /></button>
            <button aria-label={mode === "idle" ? "Use microphone" : "Stop audio"} title={mode === "idle" ? "Use microphone" : "Stop audio"} type="button" onClick={mode === "idle" ? listen : stop}>{mode === "idle" ? <Mic size={19} /> : <Square size={17} />}</button>
          </form>
          <div className="voice-feedback">
            {exchange.key && <button type="button" className="text-link" onClick={() => { if (mode === "speaking") stop(); else if (exchange.key) void speak(exchange.key); }}>{mode === "speaking" ? <Square size={15} /> : <Volume2 size={15} />}{mode === "speaking" ? "Stop playback" : "Read answer aloud"}</button>}
            {notice && <p role="status">{notice}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
