export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-dvh w-full flex items-center justify-center px-4 py-4 pb-safe">
      <div className="w-full max-w-lg h-full flex flex-col">{children}</div>
    </div>
  );
}
