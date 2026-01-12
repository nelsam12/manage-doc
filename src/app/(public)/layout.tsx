import Header from "../../components/layout/header";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const title = "Manage Doc";
  return (
    <>
      <section className="h-full">
        <Header title={title}></Header>
        <section>{children}</section>
      </section>
    </>
  );
}
