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
    <div className="relative">

      {/* LEFT BUTTON */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-zinc-800/80 backdrop-blur-md p-3 rounded-full border border-white/10 hover:bg-zinc-700 transition"
      >
        ◀
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-zinc-800/80 backdrop-blur-md p-3 rounded-full border border-white/10 hover:bg-zinc-700 transition"
      >
        ▶
      </button>

      {/* SCROLL CONTAINER */}
      <div
        id="Tasklist"
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto scroll-smooth px-10 py-4"
      >
        {data?.tasks?.map((task, idx) => {
          if (task.isActive) return <AcceptedTask key={idx} task={task} />;
          if (task.newTask) return <Newtask key={idx} task={task} />;
          if (task.completed) return <Completedtask key={idx} task={task} />;
          if (task.failed) return <FailedTask key={idx} task={task} />;
          return null;
        })}
      </div>
    </div>
  );
}

export default Tasklist;