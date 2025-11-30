export type QuickActionItemProps = {
  icon?: React.ReactNode;
  label: React.ReactNode;
};

export function QuickActionItem({ icon, label }: QuickActionItemProps) {
  return (
    <button
      type="button"
      className="
        flex flex-col
        w-[6.8rem] h-[6.8rem]
        md:w-[7.0625rem] md:h-[6.8125rem]
        py-3 px-[1.625rem]
        justify-center items-center
        gap-2
        rounded
        border border-transparent md:border-[#E4E2DF]
        bg-white
      "
    >
      {/* Icon wrapper */}
      <div
        className="
          flex w-12 h-12 p-[0.6rem]
          justify-center items-center shrink-0
          rounded-full bg-[#F1F3F5]
        "
      >
        {icon}
      </div>

      {/* Label */}
      <div
        className="
          text-[#303231]
          text-center text-[0.75rem] leading-[1rem]
          font-normal font-['Frutiger LT Arabic']
          h-[2rem]                 /* 👈 FIX: lock height so all cards align */
          flex items-center justify-center  /* 👈 centers single-line text vertically */
        "
      >
        {label}
      </div>
    </button>
  );
}
