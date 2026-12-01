import Image, { type StaticImageData } from "next/image";

type ProfileFrameProps = {
  alt: string;
  src: StaticImageData | string;
};

/**
 * Fixed-size frame for the profile picture. Swap the image passed in
 * (or overwrite the file in public/) and the frame keeps its dimensions;
 * any aspect ratio is scaled to fit inside.
 */
export default function ProfileFrame({ alt, src }: ProfileFrameProps) {
  return (
    <div className="profile-frame">
      <div className="profile-frame-inner">
        <Image
          alt={alt}
          fill
          priority
          sizes="(max-width: 760px) 190px, 280px"
          src={src}
        />
      </div>
    </div>
  );
}
