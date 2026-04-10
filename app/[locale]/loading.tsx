import React from "react";

const Loading = () => {
  return (
    <div
      className="flex justify-center items-center h-[calc(100vh-var(--header-h))]
        text-2xl font-semibold"
    >
      <span className="animate-bounce" style={{ animationDelay: "0ms" }}>
        Clo
      </span>
      <span className="animate-bounce" style={{ animationDelay: "150ms" }}>
        ck
      </span>
      <span className="animate-bounce" style={{ animationDelay: "300ms" }}>
        fo
      </span>
      <span className="animate-bounce" style={{ animationDelay: "400ms" }}>
        lio
      </span>
      <span className="animate-bounce" style={{ animationDelay: "500ms" }}>
        ...
      </span>
    </div>
  );
};
export default Loading;
