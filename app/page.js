export const dynamic = "force-dynamic";

async function getTotalPublishedContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&page=1&strategy=new",
      { cache: "no-store" }
    );

    if (!response.ok) {
      return null;
    }

    const totalRows = response.headers.get("x-pagination-total-rows");
    const parsed = Number(totalRows);

    return totalRows !== null && Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalPublishedContents();

  return (
    <main className="container">
      <h1>Estamos construindo a pagina</h1>

      <p className="stats">
        {totalContents !== null
          ? `Total de conteúdos publicados no TabNews: ${totalContents.toLocaleString("pt-BR")}`
          : "Total de conteúdos publicados no TabNews indisponível no momento."}
      </p>

      <a
        className="official-link"
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acessar o site oficial do TabNews
      </a>
    </main>
  );
}
