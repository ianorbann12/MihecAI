"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Mic, Square } from "lucide-react";
import { motion } from "framer-motion";

export function ChatInput({
  onSend,
  isLoading,
}: {
  onSend: (text: string) => void;
  isLoading: boolean;
}) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/mp4",
      });

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());

        const blob = new Blob(chunksRef.current, {
          type: mediaRecorder.mimeType,
        });

        if (blob.size < 100) return;

        setIsTranscribing(true);
        try {
          const formData = new FormData();
          formData.append("audio", blob, "audio.webm");

          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: formData,
          });

          if (res.ok) {
            const data = await res.json();
            if (data.text) {
              setInput((prev) => (prev ? prev + " " + data.text : data.text));
            }
          }
        } catch (err) {
          console.error("Transcribe error:", err);
        } finally {
          setIsTranscribing(false);
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert("Dovoli dostop do mikrofona v nastavitvah brskalnika.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }

  function toggleRecording() {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }

  function doSend() {
    if (!input.trim() || isLoading) return;
    onSend(input.trim());
    setInput("");
  }

  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Re-focus after sending
  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const canSend = input.trim().length > 0 && !isLoading;

  return (
    <div className="border-t border-gray-100 bg-white/90 backdrop-blur-sm p-3 sm:p-4 safe-bottom">
      <form
        action="#"
        onSubmit={(e) => {
          e.preventDefault();
          doSend();
        }}
        className="max-w-4xl mx-auto flex items-end gap-2"
      >
        <motion.button
          type="button"
          onClick={toggleRecording}
          whileTap={{ scale: 0.85 }}
          aria-label={isRecording ? "Ustavi snemanje" : "Začni snemanje"}
          style={{
            backgroundColor: isRecording
              ? "#ef4444"
              : isTranscribing
                ? "#f59e0b"
                : "#f3f4f6",
            color: isRecording || isTranscribing ? "#fff" : "#4b5563",
          }}
          className="w-11 h-11 rounded-2xl flex-shrink-0 shadow-sm flex items-center justify-center"
        >
          {isRecording ? (
            <Square className="w-5 h-5" />
          ) : (
            <Mic className="w-5 h-5" />
          )}
        </motion.button>
        <label htmlFor="chat-input" className="sr-only">Vprašanje</label>
        <input
          ref={inputRef}
          id="chat-input"
          type="text"
          value={isTranscribing ? "Prepisujem govor..." : input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            isRecording ? "Govorim... 🎙️" : "Vpiši ali povej vprašanje... 💬"
          }
          className="flex-1 rounded-2xl border-2 border-gray-200 px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 placeholder:text-gray-400 text-base shadow-sm touch-manipulation"
          disabled={isLoading || isTranscribing}
          autoComplete="off"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.85 }}
          whileHover={canSend ? { scale: 1.08 } : undefined}
          aria-label="Pošlji sporočilo"
          className="w-11 h-11 rounded-2xl flex-shrink-0 shadow-md transition-colors flex items-center justify-center"
          style={{
            background: canSend
              ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
              : "#e0e7ff",
            color: canSend ? "#fff" : "rgba(99,102,241,0.4)",
          }}
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </form>
    </div>
  );
}
