
import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/gemini';
import { Message } from '../types';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Great day! I am TIN. What business are you building, and are you ready to scale with AI?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isVoiceModeActive, setIsVoiceModeActive] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const handleSendRef = useRef<any>(null);

  useEffect(() => {
    handleSendRef.current = async (textOverride?: string) => {
      const textToSend = textOverride || input;
      if (!textToSend.trim() || isLoading || isThinking) return;

      const isVoiceMode = isListening || !!textOverride;

      if (isListening) {
        pauseListening();
      } else {
        // Cancel any ongoing speech if user starts typing/sending text
        window.speechSynthesis.cancel();
      }

      const userMessage: Message = { role: 'user', text: textToSend };
      setMessages(prev => [...prev, userMessage]);
      setInput('');
      setIsLoading(true);
      setIsThinking(true);

      try {
        const responseText = await sendMessageToGemini(textToSend, messages);
        setMessages(prev => [...prev, { role: 'model', text: responseText }]);
        
        // Only speak if we were in voice mode at the start of this send
        if (isVoiceMode) {
          speak(responseText, () => {
            // Restart listening after a natural pause to avoid picking up echoes
            setTimeout(() => {
              setIsThinking(false);
              setIsLoading(false);
              if (isOpen) { 
                startListening();
              }
            }, 1000); 
          });
        } else {
          setIsThinking(false);
          setIsLoading(false);
        }
      } catch (err) {
        setMessages(prev => [...prev, { role: 'model', text: "Signal lost. Attempting reconnection..." }]);
        setIsThinking(false);
        setIsLoading(false);
      }
    };
  }, [input, isLoading, isListening, messages, isThinking, isOpen]);

  const silenceTimerRef = useRef<any>(null);

  const isThinkingRef = useRef(false);
  useEffect(() => {
    isThinkingRef.current = isThinking;
  }, [isThinking]);

  const isOpenRef = useRef(false);
  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      // Increase max alternatives for better accuracy
      recognition.maxAlternatives = 3;

      recognition.onstart = () => {
        console.log('TIN Speech recognition started event.');
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        const currentText = finalTranscript || interimTranscript;
        if (currentText && !isThinkingRef.current) {
          console.log('TIN Listening:', currentText);
          setInput(currentText);
          
          if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
          
          // Dynamic silence detection: 
          // If it's a long sentence, wait a bit longer (1.5s)
          // If it's a short phrase, wait 1s
          const silenceDelay = currentText.split(' ').length > 5 ? 1500 : 1000;
          
          silenceTimerRef.current = setTimeout(() => {
            if (currentText.trim() && handleSendRef.current) {
              console.log('TIN Detected silence, sending:', currentText);
              handleSendRef.current(currentText);
            }
          }, silenceDelay); 
        }
      };

      recognition.onerror = (event: any) => {
        console.error('TIN Speech recognition error:', event.error);
        setIsListening(false);
        
        if (event.error === 'not-allowed') {
          shouldBeListeningRef.current = false;
          setIsVoiceModeActive(false);
          setMessages(prev => [...prev, { role: 'model', text: "Microphone access denied. Please enable it in your browser settings to use voice mode." }]);
        }

        // If it's a transient error and we should be listening, try to recover
        if (shouldBeListeningRef.current && !isThinkingRef.current && isOpenRef.current && event.error !== 'not-allowed') {
          console.log('TIN Attempting to recover from error...');
          setTimeout(() => {
            if (shouldBeListeningRef.current) startListening();
          }, 1500);
        }
      };

      recognition.onend = () => {
        console.log('TIN Speech recognition ended event.');
        setIsListening(false);
        // Automatically restart if we should be listening and not thinking
        if (shouldBeListeningRef.current && !isThinkingRef.current && isOpenRef.current) {
          console.log('TIN Restarting listener automatically...');
          setTimeout(() => {
            if (shouldBeListeningRef.current && !isListening) {
              startListening();
            }
          }, 300);
        }
      };

      recognitionRef.current = recognition;
    } else {
      setIsSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const handleVoiceTrigger = () => {
      startVoiceMode();
    };
    window.addEventListener('trigger-tin-voice', handleVoiceTrigger);
    return () => window.removeEventListener('trigger-tin-voice', handleVoiceTrigger);
  }, [messages]); // messages is needed for startVoiceMode to get messages[0]

  useEffect(() => {
    let timeout: any;
    if (isVoiceModeActive && !isListening && !isThinking && isOpen) {
      timeout = setTimeout(() => {
        console.log('TIN stuck in Waiting state, forcing restart...');
        startListening();
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [isVoiceModeActive, isListening, isThinking, isOpen]);

  const handleSend = async (textOverride?: string) => {
    handleSendRef.current(textOverride);
  };

  const shouldBeListeningRef = useRef(false);

  const pauseListening = () => {
    shouldBeListeningRef.current = false;
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    setIsListening(false);
  };

  const cancelListening = () => {
    console.log('TIN Cancelling listening...');
    pauseListening();
    window.speechSynthesis.cancel();
    setIsVoiceModeActive(false);
    setInput('');
  };

  const startListening = () => {
    if (!isSpeechSupported || isThinkingRef.current) return;
    
    setIsVoiceModeActive(true);
    shouldBeListeningRef.current = true;
    
    // If already listening, don't try to start again
    if (isListening) {
      console.log('TIN already listening, skipping start.');
      return;
    }

    console.log('TIN Requesting start listening...');
    setInput(''); // Clear input for new session
    try {
      recognitionRef.current?.start();
      // Note: isListening is set to true in the onstart event handler
    } catch (err) {
      console.error('TIN Speech recognition start error:', err);
      // Handle "already started" or "InvalidStateError" gracefully
      if (err instanceof Error && (err.message.includes('already started') || err.name === 'InvalidStateError')) {
        setIsListening(true);
      } else {
        setIsListening(false);
      }
    }
  };

  const stopListening = () => {
    cancelListening();
  };

  const toggleListening = () => {
    if (!isSpeechSupported) {
      setMessages(prev => [...prev, { role: 'model', text: "Voice interaction is not supported in this browser. Please use Chrome or Safari for the full experience." }]);
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const speak = (text: string, callback?: () => void) => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    let callbackCalled = false;

    const safeCallback = () => {
      if (!callbackCalled) {
        callbackCalled = true;
        if (callback) callback();
      }
    };

    utterance.onend = safeCallback;
    utterance.onerror = safeCallback;

    // Safety timeout based on text length (approx 100ms per word + 2s buffer)
    const estimatedDuration = (text.split(' ').length * 100) + 2000;
    setTimeout(safeCallback, estimatedDuration);

    window.speechSynthesis.speak(utterance);
  };

  const startVoiceMode = () => {
    setIsOpen(true);
    const initialMessage = messages[messages.length - 1].text;
    speak(initialMessage, () => {
      startListening();
    });
  };

  const renderMessageText = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
            {part.includes('strategy-call') ? 'Schedule Architect Call' : part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-10 right-10 z-[60]">
      {!isOpen && (
        <div className="flex items-center gap-4 group">
          <div className="bg-white px-4 py-2 rounded-xl shadow-xl border border-slate-100 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 pointer-events-none">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 whitespace-nowrap">Chat with TIN</p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all relative"
          >
            <i className="fa-solid fa-robot text-lg"></i>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      )}

      {isOpen && (
        <div className="w-80 md:w-[400px] h-[600px] bg-white border border-slate-200 rounded-[2rem] flex flex-col shadow-[0_50px_100px_rgba(0,0,0,0.15)] overflow-hidden animate-scale-up">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-microchip text-white text-xs"></i>
              </div>
              <div>
                <p className="text-slate-900 font-bold text-xs">TIN</p>
                <p className="text-slate-500 text-[9px] uppercase tracking-widest font-black">Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-900 transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-white">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white font-medium shadow-md' 
                    : 'bg-slate-50 text-slate-700 border border-slate-100'
                }`}>
                  {renderMessageText(m.text)}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100">
            {isVoiceModeActive ? (
              <div className="flex flex-col items-center justify-center py-8 animate-fade-in w-full">
                <div className="relative mb-8">
                  {isListening && <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping"></div>}
                  <div className={`relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl border-4 border-white transition-colors duration-500 ${
                    isListening ? 'bg-red-500' : isThinking ? 'bg-indigo-600' : 'bg-slate-400'
                  }`}>
                    {isThinking ? (
                      <i className="fa-solid fa-microchip text-white text-4xl animate-pulse"></i>
                    ) : (
                      <i className="fa-solid fa-microphone text-white text-4xl"></i>
                    )}
                  </div>
                </div>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] mb-6 animate-pulse">
                  {isListening ? 'Listening...' : isThinking ? 'TIN is thinking...' : 'Waiting...'}
                </p>
                <div className="min-h-[3rem] w-full px-4">
                  <p className="text-slate-900 font-bold text-xl text-center leading-tight">
                    {input || (isListening ? "Speak now..." : "")}
                  </p>
                </div>
                <button 
                  onClick={cancelListening}
                  className="mt-8 px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-full transition-colors text-[10px] font-black uppercase tracking-widest"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex gap-3 items-center">
                <button
                  onClick={toggleListening}
                  className="w-12 h-12 rounded-xl flex items-center justify-center bg-white text-slate-600 hover:bg-slate-100 transition-all shadow-md border border-slate-100"
                >
                  <i className="fa-solid fa-microphone"></i>
                </button>
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (isListening) cancelListening();
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="How can we help?"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-300 transition-all text-slate-900 placeholder:text-slate-400 font-medium"
                  />
                </div>
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading}
                  className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  <i className="fa-solid fa-arrow-up-long"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
