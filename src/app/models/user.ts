// L'interface user. Le mot de passe sert seulement à se connecter, le back ne le renvoie jamais.
export interface User {
  id: number;
  login: string;
  password: string;
  token: string;
}
