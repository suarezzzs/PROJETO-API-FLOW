import { getListEpisodes,getFilterEpisodes } from "./controllers/podcasts-controller";
import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-methods";
import * as http from "http";

export const app = async(request: http.IncomingMessage, response: http.ServerResponse) => {

    // querystring
    // http://localhost:3636/api/episode?p=flow
    const [baseUrl, queryString] = request.url?.split("?") ?? ["", ""];
    

    // listar podcast
    if(request.method === HttpMethod.GET && baseUrl === Routes.LIST){
       await getListEpisodes(request, response);
    }
    if(request.method === HttpMethod.GET && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(request, response);
    }
    response.end()

}