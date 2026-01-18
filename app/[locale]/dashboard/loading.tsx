import React from "react";

export default function Loading() {
  return (
    <>
      <div
        className="fixed inset-0 flex items-center justify-center 
       bg-linear-to-b from-purple-900 to-purple-950 "
      >
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-white border-t-transparent" />
      </div>
    </>
  );
}
