type Props = {
  text?: string;
  tone?: "yellow" | "black" | "orange" | "cream";
  reverse?: boolean;
  big?: boolean;
};

export default function Marquee({
  text = "WELCOME TO THE GLO — GLO GANG — NOT FROM THIS WORLD —",
  tone = "yellow",
  reverse,
  big,
}: Props) {
  const unit = `${text} `;
  return (
    <div className={`marquee m-${tone} ${big ? "m-big" : ""}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? "rev" : ""}`}>
        {[0, 1].map((k) => (
          <div className="marquee-set" key={k}>
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                {unit}
                <i>★</i>{" "}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
