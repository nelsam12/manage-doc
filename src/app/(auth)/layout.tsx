import Header from "@/components/layout/header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const title = "Manage Doc";

  return (
    <>
      <div className="h-full">
        <Header title={title}></Header>
        <section className="p-5 flex items-center h-full justify-center">
          {children}
        </section>
      </div>
    </>
  );
}
