interface Props {
  initials: string;
  color: string;        // background color
  textColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  sm:  { width: 28, height: 28, fontSize: 10 },
  md:  { width: 32, height: 32, fontSize: 11 },
  lg:  { width: 40, height: 40, fontSize: 13 },
  xl:  { width: 64, height: 64, fontSize: 20 },
};

export default function Avatar({ initials, color, textColor, size = 'md' }: Props) {
  const s = sizeMap[size];
  return (
    <div
      style={{
        width: s.width, height: s.height, borderRadius: '50%',
        background: color, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: s.fontSize, fontWeight: 700,
        color: textColor ?? '#1A1A1A', flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}
