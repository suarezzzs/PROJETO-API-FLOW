import * as http from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { StatusCode } from "../utils/status-code";
import { ContentType } from "../utils/content-type";

export const getListEpisodes = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  try {
    const content = await serviceListEpisodes();
    response.writeHead(StatusCode.OK, { "Content-Type": ContentType.JSON });
    response.end(JSON.stringify(content));
  } catch (error) {
    response.writeHead(StatusCode.INTERNAL_SERVER_ERROR, { "Content-Type": ContentType.JSON });
    response.end(JSON.stringify({ message: "Erro interno do servidor" }));
  }
};

export const getFilterEpisodes = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  try {
    const content = await serviceFilterEpisodes(request.url);
    response.writeHead(StatusCode.OK, { "Content-Type": ContentType.JSON });
    response.end(JSON.stringify(content));
  } catch (error) {
    response.writeHead(StatusCode.INTERNAL_SERVER_ERROR, { "Content-Type": ContentType.JSON });
    response.end(JSON.stringify({ message: "Erro interno do servidor" }));
  }
};