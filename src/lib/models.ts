/** Web-optimised 3D models (built by scripts/optimize-models.sh) and their loading posters. */
export interface Model3D {
  src: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  alt: string;
}

export const TRAINER_MODEL: Model3D = {
  src: "/3d/trainer.glb",
  poster: "/3d/posters/trainer.webp",
  posterWidth: 1200,
  posterHeight: 675,
  alt: "3D model of the Vernu Pulse 1 running trainer in black with a white wave midsole",
};

export type TshirtColour = "black" | "avocado" | "white";

export interface TshirtOption extends Model3D {
  id: TshirtColour;
  label: string;
  /** Swatch fill shown on the colour button. */
  swatch: string;
}

const TEE_POSTER = { posterWidth: 1200, posterHeight: 1607 } as const;

export const TSHIRT_OPTIONS: readonly TshirtOption[] = [
  {
    id: "black",
    label: "Black",
    swatch: "#141414",
    src: "/3d/tshirt-black.glb",
    poster: "/3d/posters/tshirt-black.webp",
    alt: "3D model of the Vernu T-shirt in black with a small V badge on the chest",
    ...TEE_POSTER,
  },
  {
    id: "avocado",
    label: "Avocado",
    swatch: "#8a9a4b",
    src: "/3d/tshirt-avocado.glb",
    poster: "/3d/posters/tshirt-avocado.webp",
    alt: "3D model of the Vernu T-shirt in avocado green with a small V badge on the chest",
    ...TEE_POSTER,
  },
  {
    id: "white",
    label: "White",
    swatch: "#f4f4f2",
    src: "/3d/tshirt-white.glb",
    poster: "/3d/posters/tshirt-white.webp",
    alt: "3D model of the Vernu T-shirt in white with a small V badge on the chest",
    ...TEE_POSTER,
  },
];

/** Classic script that model-viewer fetches before decoding Meshopt-compressed models. */
export const MESHOPT_DECODER_URL = "/3d/meshopt_decoder.js";
