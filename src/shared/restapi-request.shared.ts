import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

const urlFactory = (url: ExternalUrls, replacements?: string[]): string => {
    let replaceURL: string = url as unknown as string;
    if (replacements && replacements.length > 0) {
      replacements.forEach((val, key) => {
        replaceURL = replaceURL.split(`ARG${key}`).join(val?.toString());
      });
    }
    return replaceURL;
  },
  ext_api_call = async (config: AxiosRequestConfig): Promise<AxiosResponse> => {
    try {
      return await axios(config);
    } catch (error) {
      return error;
    }
  };

const enum AxiosMethod {
  DELETE = 'DELETE',
  GET = 'GET',
  PATCH = 'PATCH',
  POST = 'POST',
  PUT = 'PUT'
}

const enum ExternalUrls {}

export { AxiosMethod, ext_api_call, ExternalUrls, urlFactory };
