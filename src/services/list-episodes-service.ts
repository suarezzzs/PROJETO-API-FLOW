import { repositoryPodcast } from "../repositories/podcasts-repository";


export const serviceListEpisodes = async (p0?: string) => {
    const data = await repositoryPodcast();

    return data;
}