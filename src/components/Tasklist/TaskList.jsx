import React, { useRef } from "react";
import { useSelector } from "react-redux";
import AcceptedTask from "./AcceptedTask";
import FailedTask from "./FailedTask";
import Newtask from "./Newtask";
import Completedtask from "./Completedtask";

function Tasklist() {
  const data = useSelector((state) => state.auth.user);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 400;

      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative px-6 pb-8">

      {/* LEFT BUTTON - Physical raised button */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-xl flex items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-[#DE9C4B]/50 focus:ring-offset-2 focus:ring-offset-[#020202]"
        aria-label="Scroll left"
        style={{
          background: 'linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 50%, #0a0a0a 100%)',
          border: '1px solid #1f1f1f',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `,
          transition: 'transform 0.05s ease, box-shadow 0.05s ease, border-color 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#5a420f';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.1),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7),
            0 0 0 1px rgba(222,156,75,0.3)
          `;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#1f1f1f';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `;
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'translateY(1px) scale(0.97)';
          e.currentTarget.style.boxShadow = `
            inset 0 2px 4px rgba(0,0,0,0.4),
            inset 0 -1px 0 rgba(255,255,255,0.05),
            0 1px 2px rgba(0,0,0,0.3)
          `;
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `;
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* RIGHT BUTTON - Physical raised button */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-xl flex items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-[#DE9C4B]/50 focus:ring-offset-2 focus:ring-offset-[#020202]"
        aria-label="Scroll right"
        style={{
          background: 'linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 50%, #0a0a0a 100%)',
          border: '1px solid #1f1f1f',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `,
          transition: 'transform 0.05s ease, box-shadow 0.05s ease, border-color 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#5a420f';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.1),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7),
            0 0 0 1px rgba(222,156,75,0.3)
          `;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#1f1f1f';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `;
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'translateY(1px) scale(0.97)';
          e.currentTarget.style.boxShadow = `
            inset 0 2px 4px rgba(0,0,0,0.4),
            inset 0 -1px 0 rgba(255,255,255,0.05),
            0 1px 2px rgba(0,0,0,0.3)
          `;
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 2px 4px rgba(0,0,0,0.9),
            0 8px 16px rgba(0,0,0,0.7)
          `;
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* SCROLL CONTAINER */}
      <div
        id="Tasklist"
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth px-4 py-4 scrollbar-hide"
      >
        {data?.tasks?.map((task, idx) => {
          if (task.isActive) return <AcceptedTask key={idx} task={task} />;
          if (task.newTask) return <Newtask key={idx} task={task} />;
          if (task.completed) return <Completedtask key={idx} task={task} />;
          if (task.failed) return <FailedTask key={idx} task={task} />;
          return null;
        })}
        {!data?.tasks?.length && (
          <div className="min-w-80 flex flex-col items-center justify-center py-12 text-center">
            <svg className="w-16 h-16 text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <h3 className="text-zinc-400 text-lg font-medium">No tasks assigned</h3>
            <p className="text-zinc-500 text-sm mt-1">Tasks will appear here when assigned</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Tasklist;