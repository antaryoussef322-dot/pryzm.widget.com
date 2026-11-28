import React, { useRef, useState } from 'react';
import { Sparkles, X, Send, Play, Pause, SlidersHorizontal, Eye, Thermometer } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
}

interface GesoAIFloatingButtonProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onOpenControls: () => void;
  tempUnit: 'C' | 'F';
  onToggleTempUnit?: () => void;
  maskBalance: boolean;
  onToggleMaskBalance?: () => void;
  containerHeight?: number;
}

export const GesoAIFloatingButton: React.FC<GesoAIFloatingButtonProps> = ({
  isPlaying,
  onTogglePlay,
  onOpenControls,
  tempUnit,
  onToggleTempUnit,
  maskBalance,
  onToggleMaskBalance,
}) => {
  // Position state: docked side ('left' | 'right') and vertical percentage (18% - 76%)
  const [side, setSide] = useState<'left' | 'right'>('right');
  const [topPct, setTopPct] = useState(56);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Geso AI online. Ask about Pri Sector 7, control Horizon Drift playback, or run a quick OS action below.',
    },
  ]);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    moved: boolean;
    bounds: DOMRect | null;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const parentBounds =
      btnRef.current?.offsetParent?.getBoundingClientRect() ?? null;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      bounds: parentBounds,
    };
    setIsDragging(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStartRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
      setIsDragging(true);
    }

    if (state.moved) {
      setDragOffset({ x: dx, y: dy });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStartRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!state.moved) {
      // Smooth tap action
      setIsOpen(true);
    } else if (state.bounds) {
      // Snap to left or right edge and clamp vertical % inside safe zone
      const relX = e.clientX - state.bounds.left;
      const relY = e.clientY - state.bounds.top;
      const nextSide = relX < state.bounds.width / 2 ? 'left' : 'right';
      const rawPct = (relY / state.bounds.height) * 100;
      const clampedPct = Math.max(16, Math.min(76, rawPct));
      setSide(nextSide);
      setTopPct(clampedPct);
    }

    dragStartRef.current = null;
    setDragOffset(null);
    setIsDragging(false);
  };

  const sendPrompt = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/geso-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          osContext: {
            isPlaying,
            temp: tempUnit === 'C' ? '22°C' : '72°F',
            balance: maskBalance ? 'Hidden' : '$4,898',
            alarm: '07:30',
          },
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'error',
            text: data.error ?? 'Unable to reach Geso AI right now.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'error',
          text: 'Network offline or Geso AI service unreachable.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Draggable Touch-Smooth Floating Side Handle */}
      {!isOpen && (
        <button
          ref={btnRef}
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Open Geso AI Assistant"
          style={{
            top: `${topPct}%`,
            touchAction: 'none',
            transform: dragOffset
              ? `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) scale(1.06)`
              : 'translate3d(0, -50%, 0)',
          }}
          className={`absolute z-30 min-h-[48px] min-w-[48px] flex items-center gap-1.5 px-3 py-2.5 backdrop-blur-2xl border border-cyan-300/60 bg-[#091326]/85 text-white shadow-[0_0_24px_rgba(34,211,238,0.48),inset_0_1px_0_rgba(255,255,255,0.25)] select-none active:scale-95 ${
            isDragging ? 'transition-none cursor-grabbing' : 'transition-all duration-200 cursor-grab'
          } ${
            side === 'right'
              ? 'right-0 rounded-l-2xl border-r-0 pr-2.5 pl-3'
              : 'left-0 rounded-r-2xl border-l-0 pl-2.5 pr-3'
          }`}
        >
          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.75)] shrink-0">
            <Sparkles size={13} className="text-slate-950" />
          </span>
          <span className="font-display text-[11px] font-bold tracking-wide text-cyan-100 whitespace-nowrap">
            Geso AI
          </span>
        </button>
      )}

      {/* Geso AI Interactive Glass Overlay */}
      {isOpen && (
        <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-2xl p-4 pt-safe pb-safe flex flex-col justify-between">
          {/* Header */}
          <div className="pt-8 sm:pt-7 flex items-center justify-between pb-3 border-b border-white/12">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400 flex items-center justify-center shadow-[0_0_18px_rgba(34,211,238,0.55)]">
                <Sparkles size={17} className="text-slate-950" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white leading-tight">
                  Geso AI
                </h3>
                <p className="text-[11px] text-cyan-300">Neon Horizon Assistant</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Geso AI"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Instant Touch OS Controls */}
          <div className="py-2.5 flex items-center gap-2 overflow-x-auto border-b border-white/10">
            <button
              type="button"
              onClick={onTogglePlay}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-teal-500/20 border border-teal-400/50 text-teal-200 text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'Pause Drift' : 'Play Drift'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenControls();
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal size={12} />
              <span>Controls</span>
            </button>

            {onToggleTempUnit && (
              <button
                type="button"
                onClick={onToggleTempUnit}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-200 text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Thermometer size={12} />
                <span>Unit: °{tempUnit}</span>
              </button>
            )}

            {onToggleMaskBalance && (
              <button
                type="button"
                onClick={onToggleMaskBalance}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-200 text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Eye size={12} />
                <span>{maskBalance ? 'Show Vault' : 'Hide Vault'}</span>
              </button>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto py-3 space-y-2.5 pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-auto bg-cyan-400 text-slate-950 font-medium'
                    : msg.role === 'error'
                      ? 'bg-red-500/20 border border-red-400/40 text-red-200'
                      : 'nh-glass text-slate-100'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="nh-glass max-w-[70%] rounded-2xl px-3.5 py-2.5 text-xs text-cyan-300">
                Geso AI is thinking...
              </div>
            )}
          </div>

          {/* Prompt Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendPrompt();
            }}
            className="pt-2 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Geso AI anything..."
              className="flex-1 min-h-[44px] rounded-2xl bg-white/10 border border-white/15 px-3.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send to Geso AI"
              className="min-w-[44px] min-h-[44px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-40 text-slate-950 flex items-center justify-center transition-colors shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
