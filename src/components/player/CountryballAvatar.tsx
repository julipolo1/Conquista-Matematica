import Image from "next/image";

type CountryballAvatarProps = {
  color: string;
  emblem: string;
  label: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { box: 40, text: "text-base" },
  md: { box: 64, text: "text-2xl" },
  lg: { box: 96, text: "text-4xl" },
};

export function CountryballAvatar({
  color,
  emblem,
  label,
  size = "md",
}: CountryballAvatarProps) {
  const avatarSize = sizes[size];

  return (
    <div
      aria-label={label}
      className={`relative isolate grid shrink-0 place-items-center overflow-hidden rounded-full ${avatarSize.text}`}
      style={{
        width: avatarSize.box,
        height: avatarSize.box,
        backgroundColor: color,
      }}
    >
      <Image
        src="/assets/countryball.png"
        alt=""
        fill
        sizes={`${avatarSize.box}px`}
        className="pointer-events-none absolute inset-0 z-20 select-none object-cover"
      />
      <span className="z-10 translate-y-1 drop-shadow-[0_2px_1px_rgba(0,0,0,0.45)]" aria-hidden="true">
        {emblem}
      </span>
    </div>
  );
}
