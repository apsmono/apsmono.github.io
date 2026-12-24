import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImagePreviewProps {
  name: string;
  /** Path without size or extension. */
  image: string;
  alt: string;
}

/**
 * Project screenshot that opens in a full-screen preview. In the preview the
 * image first fits the screen; clicking it zooms in, where it can be scrolled,
 * so small text stays readable on phones. The native dialog
 * handles focus, Escape and the page behind it.
 */
export function ImagePreview({ name, image, alt }: ImagePreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const show = () => {
    setZoomed(false);
    setOpen(true);
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  const handleClose = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
  };

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={`View larger image: ${alt}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-md border border-border"
      >
        <img
          src={`${image}-1200.webp`}
          srcSet={`${image}-640.webp 640w, ${image}-1200.webp 1200w`}
          sizes="(min-width: 1024px) 640px, 92vw"
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-left-top"
        />
        <span
          aria-hidden
          className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-band px-3 py-2 text-[15px] font-semibold text-band-text"
        >
          <Maximize2 size={16} />
          View larger
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} screenshot`}
        onClose={handleClose}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-log text-log-text backdrop:bg-log"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-log-border px-5 py-2">
              <p className="font-semibold">{name}</p>
              <button
                type="button"
                onClick={close}
                className="btn gap-2 border border-log-muted hover:border-log-text focus-visible:outline-log-source"
              >
                <X size={18} aria-hidden />
                Close
              </button>
            </div>
            <div
              onClick={(event) => event.target === event.currentTarget && close()}
              className={cn("min-h-0 flex-1 overflow-auto", !zoomed && "grid place-items-center p-4")}
            >
              <button
                type="button"
                onClick={() => setZoomed(!zoomed)}
                aria-label={zoomed ? "Fit image to screen" : "Zoom in"}
                className={cn(
                  "block focus-visible:outline-log-source",
                  zoomed ? "w-max cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in"
                )}
              >
                <img
                  src={`${image}-2560.webp`}
                  alt={alt}
                  width={2560}
                  height={1600}
                  className={cn(
                    "h-auto",
                    zoomed ? "w-[1280px] max-w-none lg:w-[1920px]" : "max-h-[calc(100dvh-7rem)] w-auto max-w-full"
                  )}
                />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
