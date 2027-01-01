export const revalidate = 60;

const numberFormatter = new Intl.NumberFormat("pt-BR");

async function getTotalPublishedContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&page=1&strategy=new",
      {
        method: "HEAD",
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      return null;
    }

    const totalRows = response.headers.get("x-pagination-total-rows");
    if (!totalRows) {
      return null;
    }

    const parsed = Number(totalRows);
    return Number.isFinite(parsed) ? parsed : null;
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
          ? `Total de conteúdos publicados no TabNews: ${numberFormatter.format(totalContents)}`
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
