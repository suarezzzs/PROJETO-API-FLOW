import { repositoryPodcast } from "../repositories/podcasts-repository";

/**
 * Filtra episódios de podcast com base no nome do podcast extraído de um caminho de URL.
 * @param path O caminho da URL, que pode conter um parâmetro de consulta `p` com o nome do podcast.
 * @returns Uma promessa que resolve com os dados do podcast.
 */
export const serviceFilterEpisodes = async (path: string | null | undefined) => {
  // A API `URL` é a forma padrão e mais segura de analisar URLs e extrair parâmetros.
  // O segundo argumento 'http://dummybase.com' é uma base para URLs relativas como '/api/episode?p=nerdcast'.
  const url = new URL(path || "", "http://dummybase.com");
  const podcastName = url.searchParams.get("p") || "";
  return repositoryPodcast(podcastName);
};