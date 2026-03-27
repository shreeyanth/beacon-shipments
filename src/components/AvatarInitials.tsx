interface AvatarInitialsProps {
  name: string;
  size?: "sm" | "md";
}

const colors = [
  "220 14% 35%", "145 30% 40%", "25 35% 50%", "270 25% 45%",
  "210 35% 45%", "0 30% 48%", "180 25% 40%", "40 40% 48%",
];

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

const AvatarInitials = ({ name, size = "md" }: AvatarInitialsProps) => {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2);
  const color = colors[hashName(name) % colors.length];
  const sizeClasses = size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm";

  return (
    <div
      className={`${sizeClasses} rounded-full flex items-center justify-center font-medium shrink-0`}
      style={{
        background: `hsl(${color} / 0.15)`,
        color: `hsl(${color})`,
      }}
    >
      {initials}
    </div>
  );
};

export default AvatarInitials;
