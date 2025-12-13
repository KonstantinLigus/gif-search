export class Api {
  private url: string;

  constructor(_url: string) {
    this.url = _url;
  }

  async get(endpoint: string, options?: RequestInit) {
    const res = await fetch(this.url + endpoint, options);
    return res;
  }
}
