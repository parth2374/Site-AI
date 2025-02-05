import { cn } from "./utils";

const sizes = {
  sm: 5,
  md: 10,
  lg: 20,
};

export default function AnimatedBorderTrail({
  children,
  className,
  duration = "10s",
  trailColor = "purple",
  trailSize = "md",
  contentClassName,
  ...props
}) {
  return (
    <div
      {...props}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gray-200 p-px",
        className
      )}
    >
      <div
        className="absolute inset-0  w-full animate-trail"
        style={{
          //@ts-ignore
          "--duration": duration ?? "10s",
          "--angle": "0deg",
          background: `conic-gradient(from var(--angle) at 50% 50%, transparent ${100 -
            sizes[trailSize]}%, ${trailColor})`,
        }}
      />
      <div
        className={cn(
          "relative  overflow-hidden rounded-[15px] bg-white",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}