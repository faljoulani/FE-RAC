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
        w-[7.0625rem] h-[6.8125rem]
        py-3 px-[1.625rem]
        justify-center items-center gap-3
        rounded border border-[#E4E2DF] bg-white
      "
    >
      {/* Icon wrapper */}
      <div
        className="
          flex w-[1.8rem] h-[1.8rem]
          justify-center items-center shrink-0
          text-[#654593]   /* <--- ICON COLOR */
        "
      >
        {icon ? (
          icon
        ) : (
          // Dummy placeholder icon with correct color
          <div className="w-full h-full rounded-[0.25rem] bg-[#654593]" />
        )}
      </div>

      {/* Label */}
      <div className="text-[#303231] text-center text-[0.75rem] leading-4 font-normal font-['Frutiger LT Arabic']">
        {label}
      </div>
    </button>
  );
}
