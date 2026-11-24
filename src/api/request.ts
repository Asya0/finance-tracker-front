export class ApiError extends Error {
   public status:number;

   constructor(status: number) {
      super(`Ошибка запроса: ${status}`)
      this.status = status;
   }
}

class Request {
   private readonly BASE_URL = 'http://localhost:4000'

   private handleError(response: Response) {
      if (!response.ok) {
         throw new ApiError(response.status);
      }
   }
   get(path: string) {
      return fetch(`${this.BASE_URL}/${path}`, {
         method: 'GET',
         headers: {
            'Content-Type': 'application/json',
         },
         credentials: 'include',
      }).then((response) => {
         this.handleError(response);
         return response.json();
      });
   }
   post(path: string, payload: object) {
      return fetch(`${this.BASE_URL}/${path}`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         credentials: 'include',
         body: JSON.stringify(payload),
      }).then((response) => {
         this.handleError(response);
         return response.json();
      });
   }
}
export const request = new Request();
