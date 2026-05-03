import React from "react"
import { motion, AnimatePresence } from "framer-motion"

interface CarouselImage {
  src: string
  title: string
  caption: string
}

const images: CarouselImage[] = [
  {
    src: "/img/image-carousel-1.png",
    title: "Manajemen Tenant Terpusat",
    caption:
      "Buat, kelola, dan isolasi setiap organisasi (tenant) dalam satu platform control plane yang aman dan scalable",
  },
  {
    src: "/img/image-carousel-2.jpeg",
    title: "Provisioning Otomatis dalam Hitungan Detik",
    caption:
      "Deploy tenant baru secara otomatis lengkap dengan database, user, dan konfigurasi tanpa setup manual",
  },
  {
    src: "/img/image-carousel-3.jpg",
    title: "Isolasi Data & Keamanan Tingkat Tinggi",
    caption:
      "Setiap tenant berjalan terisolasi dengan kontrol akses ketat untuk menjaga keamanan data antar organisasi",
  },
]

export const ImageCarousel: React.FC = () => {
  const [current, setCurrent] = React.useState(0)
  const [direction, setDirection] = React.useState(0)

  React.useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [images.length])

  const handleIndicatorClick = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
    }),
    center: {
      x: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
    }),
  }

  const captionVariants = {
    enter: {
      opacity: 0,
      y: 20,
    },
    center: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: -10,
    },
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Image container */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={images[current].src}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
            }}
            className="absolute inset-0"
          >
            <img
              src={images[current].src}
              alt={`Slide ${current + 1}`}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Overlay gradient */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

      {/* Caption */}
      <div className="absolute right-0 bottom-20 left-0 z-10 px-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[current].caption}
            variants={captionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto max-w-2xl"
          >
            <p className="mb-2 text-2xl font-bold text-white drop-shadow-2xl md:text-3xl">
              {images[current].title}
            </p>
            <p className="text-sm font-medium text-white/80 drop-shadow-2xl md:text-base">
              {images[current].caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicators */}
      <div className="absolute right-0 bottom-8 left-0 z-10 flex justify-center gap-2">
        {images.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => handleIndicatorClick(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
              current === i
                ? "w-8 bg-white"
                : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
