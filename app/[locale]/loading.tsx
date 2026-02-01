import React from "react";

const Loading = () => {
  return (
    <div
      className="flex justify-center items-center h-[calc(100vh_-_var(--header-h))]
        text-2xl font-semibold space-x-2"
    >
      <span className="animate-bounce" style={{ animationDelay: "0ms" }}>
        Co
      </span>
      <span className="animate-bounce" style={{ animationDelay: "150ms" }}>
        -
      </span>
      <span className="animate-bounce" style={{ animationDelay: "300ms" }}>
        Wor
      </span>
      <span className="animate-bounce" style={{ animationDelay: "400ms" }}>
        ker
      </span>
      <span className="animate-bounce" style={{ animationDelay: "500ms" }}>
        ...
      </span>
    </div>
  );
};
export default Loading;
