import { AppError } from "@/core/error-handling/AppError";
import { httpClient } from "./httpClient";
import type { AddressOf, AnyRequest, DataOf, Method, PageOf, RequestOf } from "./types/api";

const _NO_CONTENT = 204;
const _NOTHING: { data?: never } = {};
const _PLACE_IN_ADDRESS = /\{(\w+)\}/gu;

function _fillAddress(address: string, values: AnyRequest["path"] = {}): string {
  return address.replaceAll(_PLACE_IN_ADDRESS, (_place, name: string) => encodeURIComponent(String(values[name])));
}

async function _send<Reply>(method: Method, address: string, request: AnyRequest = {}): Promise<Reply> {
  const { path, query, body, file } = request;
  const response = await httpClient.request<Reply>({
    method,
    url: _fillAddress(address, path),
    params: query,
    data: file?.content ?? body,
    headers: file && { "Content-Type": file.type },
  });
  if (response.status === _NO_CONTENT) return _NOTHING as Reply;
  const isOurReply = typeof response.data === "object" && response.data !== null && "data" in response.data;
  if (!isOurReply) throw new AppError("validation", "The server sent data in an unexpected shape.");
  return response.data;
}

function _request<Verb extends Method>(method: Verb) {
  return async function sendRequest<Address extends AddressOf<Verb>>(
    address: Address,
    ...[request]: RequestOf<Address, Verb>
  ): Promise<DataOf<Address, Verb>> {
    const { data } = await _send<{ data: DataOf<Address, Verb> }>(method, address, request);
    return data;
  };
}

async function _getPage<Address extends AddressOf<"get">>(
  address: Address,
  ...[request]: RequestOf<Address, "get">
): Promise<PageOf<Address>> {
  return _send<PageOf<Address>>("get", address, request);
}

export const api = {
  get: _request("get"),
  getPage: _getPage,
  post: _request("post"),
  put: _request("put"),
  patch: _request("patch"),
  delete: _request("delete"),
};
