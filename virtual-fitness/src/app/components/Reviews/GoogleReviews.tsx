'use client'
import { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="list-section px-4 md:px-10 lg:px-20 py-10">
      <h2 className="text-2xl font-bold mb-6 text-white">OPINIONES</h2>{" "}
      <div className="flex justify-center py-10">
        <div
          className="elfsight-app-54b3f768-df04-4a6c-92f7-8614c108ac2b"
          data-elfsight-app-lazy
        ></div>
      </div>
    </section>
  );
}
