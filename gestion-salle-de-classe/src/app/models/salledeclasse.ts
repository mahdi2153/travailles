import { TypeSalle } from "./typesalle";

export class SalleDeClasse {
  idSalle: number | undefined;
  nomSalle: string | undefined;
  capacite: number | undefined;
  typeSalle: TypeSalle | undefined;
  dateCreation: Date | undefined;
}
