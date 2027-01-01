"use client";
import Image, { getImageProps } from "next/image";
import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  mobileAspectAttrs,
  type MobileAspectRatio,
} from "@/lib/mobile-aspect";

export type LayoutGridCard = {
  id: number;
  content: React.JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
  thumbnailMobile?: string;
  mobileAspect?: MobileAspectRatio;
  href?: string;
  alt?: string;
  loading?: "eager" | "lazy";
  overlay?: React.ReactNode;
};

export const LayoutGrid = ({
  cards,
  onCardClick,
  className,
}: {
  cards: LayoutGridCard[];
  onCardClick?: (card: LayoutGridCard, element: HTMLElement) => void;
  className?: string;
}) => {
  const [selected, setSelected] = useState<LayoutGridCard | null>(null);
  const [lastSelected, setLastSelected] = useState<LayoutGridCard | null>(null);

  const handleClick = (card: LayoutGridCard, element: HTMLElement) => {
    if (onCardClick) {
      onCardClick(card, element);
      return;
    }
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div
      className={cn(
        "w-full h-full p-10 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4 relative",
        className
      )}
    >
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "")} {...mobileAspectAttrs(card.mobileAspect)}>
          <motion.div
            onClick={card.href ? undefined : (e) => handleClick(card, e.currentTarget)}
            className={cn(
              card.className,
              "relative overflow-hidden",
              onCardClick && "cursor-pointer",
              selected?.id === card.id
                ? "rounded-lg cursor-pointer absolute inset-0 h-1/2 w-full md:w-1/2 m-auto z-50 flex justify-center items-center flex-wrap flex-col"
                : lastSelected?.id === card.id
                ? "z-40 bg-white rounded-xl h-full w-full"
                : "bg-white rounded-xl h-full w-full"
            )}
            layoutId={`card-${card.id}`}
            {...mobileAspectAttrs(card.mobileAspect)}
          >
            {selected?.id === card.id && <SelectedCard selected={selected} />}
            {card.href ? (
              <a
                href={card.href}
                className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4"
                onClick={(event) => {
                  if (!onCardClick || event.defaultPrevented || event.button !== 0 ||
                    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  onCardClick(card, event.currentTarget);
                }}
              >
                <ImageComponent card={card} index={i} />
                {card.overlay}
              </a>
            ) : (
              <>
                <ImageComponent card={card} index={i} />
                {card.overlay}
              </>
            )}
          </motion.div>
        </div>
      ))}
      <motion.div
        onClick={handleOutsideClick}
        className={cn(
          "absolute h-full w-full left-0 top-0 bg-black opacity-0 z-10",
          selected?.id ? "pointer-events-auto" : "pointer-events-none"
        )}
        animate={{ opacity: selected?.id ? 0.3 : 0 }}
      />
    </div>
  );
};

const ImageComponent = ({
  card,
  index,
}: {
  card: LayoutGridCard;
  index: number;
}) => {
  if (!card.thumbnail) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full bg-neutral-200"
      />
    );
  }
  if (card.href) {
    if (card.thumbnailMobile) {
      const loading = card.loading ?? (index < 2 ? "eager" : "lazy");
      const {
        props: { srcSet: mobileSrcSet },
      } = getImageProps({
        src: card.thumbnailMobile,
        alt: card.alt || "",
        fill: true,
        quality: 90,
        sizes: "(max-width: 767px) 100vw, 1px",
      });
      const { props: desktopProps } = getImageProps({
        src: card.thumbnail,
        alt: card.alt || "",
        fill: true,
        quality: 90,
        loading,
        sizes: "(max-width: 767px) 320vw, 50vw",
      });
      return (
        <picture className="absolute inset-0 block h-full w-full">
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            srcSet={mobileSrcSet}
          />
          <img
            {...desktopProps}
            alt={card.alt || ""}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
      );
    }
    return (
      <Image
        fill
        quality={90}
        loading={card.loading ?? (index < 2 ? "eager" : "lazy")}
        sizes="(max-width: 767px) 320vw, 50vw"
        src={card.thumbnail}
        alt={card.alt || ""}
        className="object-cover object-center"
      />
    );
  }
  return (
    <motion.img
      layoutId={`image-${card.id}-image`}
      src={card.thumbnail}
      height="500"
      width="500"
      className={cn(
        "object-cover object-center absolute inset-0 h-full w-full transition duration-200"
      )}
      alt="thumbnail"
    />
  );
};

const SelectedCard = ({ selected }: { selected: LayoutGridCard | null }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-lg shadow-2xl relative z-[60]">
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 0.6,
        }}
        className="absolute inset-0 h-full w-full bg-black opacity-60 z-10"
      />
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 100,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 100,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="relative px-8 pb-4 z-[70]"
      >
        {selected?.content}
      </motion.div>
    </div>
  );
};
